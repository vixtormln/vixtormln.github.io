// supabase-client.js
const SUPABASE_URL = 'https://ervmysyovhgtxqfwkgyn.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Rf2ydHf3UUWGhVNasiv4vg_bv-zFc80';

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

window.PortfolioAdmin = {
  async loadBookState() {
    const { data, error } = await sb
      .from('portfolio_state')
      .select('book_title, book_author, book_progress')
      .eq('id', 1)
      .single();

    if (error || !data) {
      console.error('Erro ao carregar leitura:', error?.message);
      return null;
    }

    const titleEl = document.getElementById('book-title');
    const authorEl = document.getElementById('book-author');
    const progressTextEl = document.getElementById('book-progress-text');
    const progressBarEl = document.getElementById('book-progress-bar');

    if (titleEl) titleEl.textContent = data.book_title;
    if (authorEl) authorEl.textContent = data.book_author;
    if (progressTextEl) progressTextEl.textContent = `${data.book_progress}%`;
    if (progressBarEl) progressBarEl.style.width = `${data.book_progress}%`;

    return data;
  },

  async login(email, password) {
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return data.user;
  },

  async logout() {
    await sb.auth.signOut();
    const modal = document.getElementById('termlink-admin-modal');
    if (modal) modal.remove();
  },

  async isAuthenticated() {
    const { data } = await sb.auth.getSession();
    return Boolean(data?.session);
  },

  async openAdminPanel() {
    const loggedIn = await this.isAuthenticated();
    if (!loggedIn) return false;

    const current = await this.loadBookState() || {
      book_title: '',
      book_author: '',
      book_progress: 0
    };

    const existing = document.getElementById('termlink-admin-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'termlink-admin-modal';
    modal.style.cssText = `
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.8);
      display: flex; align-items: center; justify-content: center;
      z-index: 9999; font-family: monospace;
    `;

    modal.innerHTML = `
      <div style="background: #0d1117; border: 1px solid #30363d; border-radius: 8px; padding: 24px; width: 100%; max-width: 420px; color: #e6edf3; box-shadow: 0 12px 32px rgba(0,0,0,0.6);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <strong style="font-size: 15px; color: #58a6ff;">root@termlink:~/admin</strong>
          <button id="admin-close-btn" style="background: none; border: none; color: #8b949e; cursor: pointer; font-size: 18px;">&times;</button>
        </div>

        <label style="display: block; font-size: 12px; color: #8b949e; margin-bottom: 4px;">Livro atual</label>
        <input id="admin-book-title" type="text" value="${current.book_title.replace(/"/g, '&quot;')}"
          style="width: 100%; box-sizing: border-box; padding: 8px 10px; margin-bottom: 12px; background: #161b22; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3; font-family: inherit;" />

        <label style="display: block; font-size: 12px; color: #8b949e; margin-bottom: 4px;">Autor</label>
        <input id="admin-book-author" type="text" value="${current.book_author.replace(/"/g, '&quot;')}"
          style="width: 100%; box-sizing: border-box; padding: 8px 10px; margin-bottom: 12px; background: #161b22; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3; font-family: inherit;" />

        <label style="display: block; font-size: 12px; color: #8b949e; margin-bottom: 4px;">
          Progresso: <span id="admin-progress-val">${current.book_progress}%</span>
        </label>
        <input id="admin-book-progress" type="range" min="0" max="100" value="${current.book_progress}"
          style="width: 100%; margin-bottom: 18px; cursor: pointer;" />

        <div id="admin-status-msg" style="font-size: 12px; margin-bottom: 12px; min-height: 16px;"></div>

        <div style="display: flex; gap: 8px; justify-content: space-between;">
          <button id="admin-logout-btn" style="padding: 8px 12px; background: transparent; border: 1px solid #f85149; color: #f85149; border-radius: 4px; cursor: pointer; font-family: inherit;">
            Logout
          </button>
          <button id="admin-save-btn" style="padding: 8px 16px; background: #238636; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-family: inherit; font-weight: bold;">
            Salvar alterações
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const rangeInput = document.getElementById('admin-book-progress');
    const rangeLabel = document.getElementById('admin-progress-val');
    const statusMsg = document.getElementById('admin-status-msg');

    rangeInput.addEventListener('input', () => {
      rangeLabel.textContent = `${rangeInput.value}%`;
    });

    document.getElementById('admin-close-btn').onclick = () => modal.remove();

    document.getElementById('admin-logout-btn').onclick = async () => {
      await this.logout();
    };

    document.getElementById('admin-save-btn').onclick = async () => {
      statusMsg.style.color = '#8b949e';
      statusMsg.textContent = 'Salvando no Supabase...';

      const payload = {
        book_title: document.getElementById('admin-book-title').value.trim(),
        book_author: document.getElementById('admin-book-author').value.trim(),
        book_progress: Number(rangeInput.value),
        updated_at: new Date().toISOString()
      };

      const { error } = await sb
        .from('portfolio_state')
        .update(payload)
        .eq('id', 1);

      if (error) {
        statusMsg.style.color = '#f85149';
        statusMsg.textContent = `Erro: ${error.message}`;
        return;
      }

      await this.loadBookState();
      statusMsg.style.color = '#3fb950';
      statusMsg.textContent = 'Atualizado com sucesso!';
    };

    return true;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.PortfolioAdmin.loadBookState();
});