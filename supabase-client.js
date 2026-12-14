(() => {
    const SUPABASE_URL = 'https://ervmysyovhgtxqfwkgyn.supabase.co';
    const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Rf2ydHf3UUWGhVNasiv4vg_bv-zFc80';

    const sb = window.supabase
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
        : null;

    const modalText = {
        pt: {
            tabBook: 'Leitura',
            tabLocation: 'Localização',
            tabTrivia: 'Curiosidades',
            bookTitleLabel: 'Livro atual',
            bookAuthorLabel: 'Autor',
            progressLabel: 'Progresso (0 a 100%)',
            countryPtLabel: 'País (PT-BR)',
            countryEnLabel: 'País (EN)',
            regionLabel: 'Cidade / Estado',
            triviaCatMe: 'Sobre mim',
            triviaCatSite: 'Sobre o site',
            triviaTagPlaceholder: 'Tag (ex: Músicas)',
            triviaTextPlaceholder: 'Texto da curiosidade...',
            triviaAddBtn: '+ Adicionar curiosidade',
            triviaEmpty: 'Nenhuma curiosidade nesta categoria ainda.',
            logoutBtn: 'Logout',
            saveBtn: 'Salvar alterações',
            saving: 'Salvando no Supabase...',
            saved: 'Atualizado com sucesso!',
            emptyBookFields: 'Preencha o título e o autor do livro.',
            emptyLocationFields: 'Preencha o país e a cidade/estado.',
            invalidTriviaFields: 'Preencha a tag e o texto de todas as curiosidades adicionadas.',
            unavailable: 'Cliente Supabase indisponível.'
        },
        en: {
            tabBook: 'Reading',
            tabLocation: 'Location',
            tabTrivia: 'Trivia',
            bookTitleLabel: 'Current book',
            bookAuthorLabel: 'Author',
            progressLabel: 'Progress (0 to 100%)',
            countryPtLabel: 'Country (PT-BR)',
            countryEnLabel: 'Country (EN)',
            regionLabel: 'City / State',
            triviaCatMe: 'About me',
            triviaCatSite: 'About the site',
            triviaTagPlaceholder: 'Tag (e.g. Music)',
            triviaTextPlaceholder: 'Trivia text...',
            triviaAddBtn: '+ Add trivia',
            triviaEmpty: 'No trivia items in this category yet.',
            logoutBtn: 'Logout',
            saveBtn: 'Save changes',
            saving: 'Saving to Supabase...',
            saved: 'Updated successfully!',
            emptyBookFields: 'Please fill in both book title and author.',
            emptyLocationFields: 'Please fill in country and city/state.',
            invalidTriviaFields: 'Please fill in both tag and text for every trivia item.',
            unavailable: 'Supabase client unavailable.'
        }
    };

    let lastLoadedState = null;

    function getLang() {
        return document.documentElement.lang === 'en' ? 'en' : 'pt';
    }

    function notifyAuthState(authenticated) {
        window.dispatchEvent(
            new CustomEvent('portfolio:auth-changed', {
                detail: { authenticated: Boolean(authenticated) }
            })
        );
    }

    function escapeAttr(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function cloneTrivia(source) {
        const fallback = window.PortfolioUI?.getDefaultTrivia
            ? window.PortfolioUI.getDefaultTrivia()
            : { pt: { me: [], site: [] }, en: { me: [], site: [] } };

        const base = source && typeof source === 'object' ? source : fallback;
        const result = { pt: { me: [], site: [] }, en: { me: [], site: [] } };

        ['pt', 'en'].forEach((lang) => {
            ['me', 'site'].forEach((cat) => {
                const list = Array.isArray(base?.[lang]?.[cat])
                    ? base[lang][cat]
                    : (fallback?.[lang]?.[cat] || []);
                result[lang][cat] = list.map((item) => ({
                    tag: String(item?.tag ?? ''),
                    text: String(item?.text ?? '')
                }));
            });
        });

        return result;
    }

    function ensureAdminStyles() {
        if (document.getElementById('portfolio-admin-styles')) return;

        const style = document.createElement('style');
        style.id = 'portfolio-admin-styles';
        style.textContent = `
            .admin-modal-card {
                width: 100%;
                max-width: 540px;
                background-color: var(--surface, #141418);
                color: var(--text, #f4f4f5);
                border: 1px solid var(--border, #2a2a33);
                border-radius: 14px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.58);
                overflow: hidden;
                display: flex;
                flex-direction: column;
                max-height: 86vh;
                animation: modal-pop 0.18s ease;
            }
            .admin-top-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 12px 16px 6px 16px;
                background-color: var(--bg, #09090b);
            }
            .admin-host-title {
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 0.86rem;
                font-weight: 700;
                color: var(--accent, #a5b4fc);
            }
            .admin-tab-bar {
                padding-top: 4px;
                overflow-x: auto;
            }
            .admin-body {
                padding: 18px 20px;
                overflow-y: auto;
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 14px;
            }
            .admin-field {
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            .admin-label {
                font-size: 0.78rem;
                color: var(--muted, #9ca3af);
                font-weight: 500;
            }
            .admin-input,
            .admin-textarea {
                width: 100%;
                box-sizing: border-box;
                padding: 9px 12px;
                background-color: var(--bg, #09090b);
                border: 1px solid var(--border, #2a2a33);
                border-radius: 8px;
                color: var(--text, #f4f4f5);
                font-size: 0.88rem;
                outline: none;
                transition: border-color 0.15s ease;
            }
            .admin-input:focus,
            .admin-textarea:focus {
                border-color: var(--accent, #a5b4fc);
            }
            .admin-textarea {
                resize: vertical;
                min-height: 66px;
                line-height: 1.45;
            }
            .admin-number-wrap {
                display: flex;
                align-items: center;
                max-width: 150px;
                background-color: var(--bg, #09090b);
                border: 1px solid var(--border, #2a2a33);
                border-radius: 8px;
                padding-right: 12px;
                transition: border-color 0.15s ease;
            }
            .admin-number-wrap:focus-within {
                border-color: var(--accent, #a5b4fc);
            }
            .admin-number-wrap input {
                width: 100%;
                padding: 9px 8px 9px 12px;
                background: transparent;
                border: none;
                color: var(--text, #f4f4f5);
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 0.92rem;
                font-weight: 700;
                outline: none;
            }
            .admin-number-suffix {
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 0.84rem;
                color: var(--muted, #9ca3af);
                user-select: none;
            }
            .admin-grid-2 {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 12px;
            }
            .admin-subbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
            }
            .admin-seg-group {
                display: inline-flex;
                gap: 4px;
                padding: 3px;
                background-color: var(--bg, #09090b);
                border: 1px solid var(--border, #2a2a33);
                border-radius: 8px;
            }
            .admin-seg-btn {
                padding: 4px 10px;
                border-radius: 6px;
                border: none;
                background: transparent;
                color: var(--muted, #9ca3af);
                font-size: 0.76rem;
                font-weight: 600;
                cursor: pointer;
                transition: background-color 0.15s ease, color 0.15s ease;
            }
            .admin-seg-btn.active {
                background-color: var(--surface-hover, #202027);
                color: var(--accent, #a5b4fc);
            }
            .admin-trivia-list {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .admin-trivia-card {
                padding: 12px;
                border-radius: 10px;
                background-color: var(--bg, #09090b);
                border: 1px solid var(--border, #2a2a33);
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .admin-trivia-card-top {
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .admin-trivia-index {
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 0.74rem;
                color: var(--accent, #a5b4fc);
                font-weight: 700;
            }
            .admin-trivia-card-top .admin-input {
                background-color: var(--surface, #141418);
                padding: 6px 10px;
                font-size: 0.82rem;
            }
            .admin-trivia-card .admin-textarea {
                background-color: var(--surface, #141418);
                font-size: 0.84rem;
            }
            .admin-remove-btn {
                width: 28px;
                height: 28px;
                flex-shrink: 0;
                border-radius: 6px;
                border: 1px solid var(--border, #2a2a33);
                background: transparent;
                color: var(--muted, #9ca3af);
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: color 0.15s ease, border-color 0.15s ease;
            }
            .admin-remove-btn:hover {
                color: #f87171;
                border-color: #ef4444;
            }
            .admin-add-btn {
                padding: 8px 12px;
                border-radius: 8px;
                border: 1px dashed var(--border, #2a2a33);
                background: transparent;
                color: var(--accent, #a5b4fc);
                font-size: 0.8rem;
                font-weight: 600;
                cursor: pointer;
                transition: border-color 0.15s ease, background-color 0.15s ease;
            }
            .admin-add-btn:hover {
                border-color: var(--accent, #a5b4fc);
                background-color: rgba(255, 255, 255, 0.03);
            }
            .admin-footer {
                padding: 14px 20px 18px 20px;
                border-top: 1px solid var(--border-subtle, rgba(255,255,255,0.06));
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .admin-status {
                font-size: 0.8rem;
                min-height: 18px;
                color: var(--muted, #9ca3af);
            }
            .admin-actions {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
            }
            .admin-logout-btn {
                padding: 8px 14px;
                background: transparent;
                border: 1px solid #ef4444;
                color: #f87171;
                border-radius: 8px;
                cursor: pointer;
                font-size: 0.84rem;
                font-weight: 600;
            }
            .admin-save-btn {
                padding: 8px 18px;
                background-color: var(--accent, #a5b4fc);
                border: none;
                color: var(--bg, #09090b);
                border-radius: 8px;
                cursor: pointer;
                font-size: 0.84rem;
                font-weight: 700;
            }
            .admin-save-btn:disabled {
                opacity: 0.6;
                cursor: wait;
            }
            @media (max-width: 520px) {
                .admin-grid-2 {
                    grid-template-columns: 1fr;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function applyStateToDOM(data) {
        if (!data) return;
        lastLoadedState = data;

        const progress = Math.max(0, Math.min(100, Math.round(Number(data.book_progress) || 0)));

        const titleEl = document.getElementById('book-title');
        const authorEl = document.getElementById('book-author');
        const progressTextEl = document.getElementById('book-progress-text');
        const progressBarEl = document.getElementById('book-progress-bar');
        const progressTrackEl = document.getElementById('book-progress-track');

        if (titleEl && data.book_title) titleEl.textContent = data.book_title;
        if (authorEl && data.book_author) authorEl.textContent = data.book_author;
        if (progressTextEl) progressTextEl.textContent = `${progress}%`;
        if (progressBarEl) progressBarEl.style.width = `${progress}%`;
        if (progressTrackEl) progressTrackEl.setAttribute('aria-valuenow', String(progress));

        if (window.PortfolioUI?.applyRemoteState) {
            window.PortfolioUI.applyRemoteState(data);
        }
    }

    window.PortfolioAdmin = {
        async loadBookState() {
            if (!sb) return null;

            const { data, error } = await sb
                .from('portfolio_state')
                .select('*')
                .eq('id', 1)
                .single();

            if (error || !data) {
                console.error('Erro ao carregar dados do portfólio:', error?.message);
                return null;
            }

            applyStateToDOM(data);
            return data;
        },

        async login(email, password) {
            if (!sb) throw new Error(modalText[getLang()].unavailable);

            const { data, error } = await sb.auth.signInWithPassword({ email, password });
            if (error) throw new Error(error.message);

            notifyAuthState(true);
            return data.user;
        },

        async logout() {
            if (sb) {
                await sb.auth.signOut();
            }
            const modal = document.getElementById('portfolio-admin-modal');
            if (modal) modal.remove();
            notifyAuthState(false);
        },

        async isAuthenticated() {
            if (!sb) return false;
            const { data } = await sb.auth.getSession();
            return Boolean(data?.session);
        },

        async openAdminPanel() {
            const loggedIn = await this.isAuthenticated();
            if (!loggedIn) return false;

            ensureAdminStyles();

            const t = modalText[getLang()];
            const fresh = (await this.loadBookState()) || lastLoadedState || {};

            const draft = {
                book_title: fresh.book_title ?? document.getElementById('book-title')?.textContent ?? '',
                book_author: fresh.book_author ?? document.getElementById('book-author')?.textContent ?? '',
                book_progress: Math.max(0, Math.min(100, Math.round(Number(fresh.book_progress ?? 42)))),
                location_country_pt: fresh.location_country_pt ?? 'Brasil',
                location_country_en: fresh.location_country_en ?? 'Brazil',
                location_region: fresh.location_region ?? document.getElementById('location-region')?.textContent ?? 'Rio de Janeiro, RJ',
                trivia_items: cloneTrivia(fresh.trivia_items)
            };

            let activeTab = 'book'; // 'book' | 'location' | 'trivia'
            let triviaCat = 'me';   // 'me' | 'site'
            let triviaLang = getLang(); // 'pt' | 'en'

            const existing = document.getElementById('portfolio-admin-modal');
            if (existing) existing.remove();

            const modal = document.createElement('div');
            modal.id = 'portfolio-admin-modal';
            modal.className = 'modal-backdrop';
            modal.style.zIndex = '135';

            modal.innerHTML = `
                <div class="admin-modal-card" role="dialog" aria-modal="true" aria-label="Painel Administrativo">
                    <div class="admin-top-head">
                        <span class="admin-host-title">root@portfolio:~/admin</span>
                        <button id="admin-close-btn" class="modal-close" type="button" aria-label="Fechar">&times;</button>
                    </div>

                    <div class="browser-tab-bar admin-tab-bar">
                        <div class="browser-tabs" role="tablist">
                            <button type="button" class="browser-tab active" data-admin-tab="book">${t.tabBook}</button>
                            <button type="button" class="browser-tab" data-admin-tab="location">${t.tabLocation}</button>
                            <button type="button" class="browser-tab" data-admin-tab="trivia">${t.tabTrivia}</button>
                        </div>
                    </div>

                    <div id="admin-tab-body" class="admin-body"></div>

                    <div class="admin-footer">
                        <div id="admin-status-msg" class="admin-status"></div>
                        <div class="admin-actions">
                            <button id="admin-logout-btn" class="admin-logout-btn" type="button">${t.logoutBtn}</button>
                            <button id="admin-save-btn" class="admin-save-btn" type="button">${t.saveBtn}</button>
                        </div>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const bodyEl = document.getElementById('admin-tab-body');
            const statusMsg = document.getElementById('admin-status-msg');
            const saveBtn = document.getElementById('admin-save-btn');
            const tabBtns = modal.querySelectorAll('[data-admin-tab]');

            function syncCurrentTabInputsToDraft() {
                if (activeTab === 'book') {
                    const titleInput = document.getElementById('admin-book-title');
                    const authorInput = document.getElementById('admin-book-author');
                    const progInput = document.getElementById('admin-book-progress');
                    if (titleInput) draft.book_title = titleInput.value;
                    if (authorInput) draft.book_author = authorInput.value;
                    if (progInput) {
                        const rawNum = Number(progInput.value);
                        draft.book_progress = Number.isFinite(rawNum)
                            ? Math.max(0, Math.min(100, Math.round(rawNum)))
                            : 0;
                    }
                } else if (activeTab === 'location') {
                    const cPt = document.getElementById('admin-loc-country-pt');
                    const cEn = document.getElementById('admin-loc-country-en');
                    const reg = document.getElementById('admin-loc-region');
                    if (cPt) draft.location_country_pt = cPt.value;
                    if (cEn) draft.location_country_en = cEn.value;
                    if (reg) draft.location_region = reg.value;
                } else if (activeTab === 'trivia') {
                    const rows = bodyEl.querySelectorAll('[data-trivia-idx]');
                    if (rows.length > 0) {
                        const updatedList = [];
                        rows.forEach((row) => {
                            const tagVal = row.querySelector('[data-trivia-field="tag"]')?.value ?? '';
                            const textVal = row.querySelector('[data-trivia-field="text"]')?.value ?? '';
                            updatedList.push({ tag: tagVal, text: textVal });
                        });
                        draft.trivia_items[triviaLang][triviaCat] = updatedList;
                    }
                }
            }

            function renderActiveTab() {
                tabBtns.forEach((btn) => {
                    btn.classList.toggle('active', btn.dataset.adminTab === activeTab);
                });

                if (activeTab === 'book') {
                    bodyEl.innerHTML = `
                        <div class="admin-field">
                            <label class="admin-label" for="admin-book-title">${t.bookTitleLabel}</label>
                            <input id="admin-book-title" class="admin-input" type="text" value="${escapeAttr(draft.book_title)}" />
                        </div>

                        <div class="admin-field">
                            <label class="admin-label" for="admin-book-author">${t.bookAuthorLabel}</label>
                            <input id="admin-book-author" class="admin-input" type="text" value="${escapeAttr(draft.book_author)}" />
                        </div>

                        <div class="admin-field">
                            <label class="admin-label" for="admin-book-progress">${t.progressLabel}</label>
                            <div class="admin-number-wrap">
                                <input id="admin-book-progress" type="number" min="0" max="100" step="1" inputmode="numeric" value="${draft.book_progress}" />
                                <span class="admin-number-suffix">%</span>
                            </div>
                        </div>
                    `;

                    const progInput = document.getElementById('admin-book-progress');
                    progInput.addEventListener('blur', () => {
                        const clamped = Math.max(0, Math.min(100, Math.round(Number(progInput.value) || 0)));
                        progInput.value = String(clamped);
                    });
                    return;
                }

                if (activeTab === 'location') {
                    bodyEl.innerHTML = `
                        <div class="admin-grid-2">
                            <div class="admin-field">
                                <label class="admin-label" for="admin-loc-country-pt">${t.countryPtLabel}</label>
                                <input id="admin-loc-country-pt" class="admin-input" type="text" value="${escapeAttr(draft.location_country_pt)}" />
                            </div>
                            <div class="admin-field">
                                <label class="admin-label" for="admin-loc-country-en">${t.countryEnLabel}</label>
                                <input id="admin-loc-country-en" class="admin-input" type="text" value="${escapeAttr(draft.location_country_en)}" />
                            </div>
                        </div>

                        <div class="admin-field">
                            <label class="admin-label" for="admin-loc-region">${t.regionLabel}</label>
                            <input id="admin-loc-region" class="admin-input" type="text" value="${escapeAttr(draft.location_region)}" />
                        </div>
                    `;
                    return;
                }

                // Aba: Curiosidades
                const currentList = draft.trivia_items[triviaLang][triviaCat] || [];
                const itemsHtml = currentList.length === 0
                    ? `<div style="font-size: 0.82rem; color: var(--muted); padding: 8px 2px;">${t.triviaEmpty}</div>`
                    : currentList.map((item, idx) => `
                        <div class="admin-trivia-card" data-trivia-idx="${idx}">
                            <div class="admin-trivia-card-top">
                                <span class="admin-trivia-index">#${idx + 1}</span>
                                <input class="admin-input" type="text" data-trivia-field="tag" placeholder="${escapeAttr(t.triviaTagPlaceholder)}" value="${escapeAttr(item.tag)}" />
                                <button type="button" class="admin-remove-btn" data-remove-trivia="${idx}" aria-label="Remover">&times;</button>
                            </div>
                            <textarea class="admin-textarea" data-trivia-field="text" placeholder="${escapeAttr(t.triviaTextPlaceholder)}">${escapeHtml(item.text)}</textarea>
                        </div>
                    `).join('');

                bodyEl.innerHTML = `
                    <div class="admin-subbar">
                        <div class="admin-seg-group">
                            <button type="button" class="admin-seg-btn ${triviaCat === 'me' ? 'active' : ''}" data-tcat="me">${t.triviaCatMe}</button>
                            <button type="button" class="admin-seg-btn ${triviaCat === 'site' ? 'active' : ''}" data-tcat="site">${t.triviaCatSite}</button>
                        </div>
                        <div class="admin-seg-group">
                            <button type="button" class="admin-seg-btn ${triviaLang === 'pt' ? 'active' : ''}" data-tlang="pt">PT-BR</button>
                            <button type="button" class="admin-seg-btn ${triviaLang === 'en' ? 'active' : ''}" data-tlang="en">EN</button>
                        </div>
                    </div>

                    <div class="admin-trivia-list">${itemsHtml}</div>

                    <button type="button" id="admin-add-trivia-btn" class="admin-add-btn">${t.triviaAddBtn}</button>
                `;

                bodyEl.querySelectorAll('[data-tcat]').forEach((btn) => {
                    btn.onclick = () => {
                        syncCurrentTabInputsToDraft();
                        triviaCat = btn.dataset.tcat;
                        renderActiveTab();
                    };
                });

                bodyEl.querySelectorAll('[data-tlang]').forEach((btn) => {
                    btn.onclick = () => {
                        syncCurrentTabInputsToDraft();
                        triviaLang = btn.dataset.tlang;
                        renderActiveTab();
                    };
                });

                bodyEl.querySelectorAll('[data-remove-trivia]').forEach((btn) => {
                    btn.onclick = () => {
                        syncCurrentTabInputsToDraft();
                        const idx = Number(btn.dataset.removeTrivia);
                        draft.trivia_items[triviaLang][triviaCat].splice(idx, 1);
                        renderActiveTab();
                    };
                });

                document.getElementById('admin-add-trivia-btn').onclick = () => {
                    syncCurrentTabInputsToDraft();
                    draft.trivia_items[triviaLang][triviaCat].push({ tag: '', text: '' });
                    renderActiveTab();
                    bodyEl.scrollTop = bodyEl.scrollHeight;
                };
            }

            tabBtns.forEach((btn) => {
                btn.onclick = () => {
                    const nextTab = btn.dataset.adminTab;
                    if (!nextTab || nextTab === activeTab) return;
                    syncCurrentTabInputsToDraft();
                    activeTab = nextTab;
                    statusMsg.textContent = '';
                    renderActiveTab();
                };
            });

            const closeModal = () => modal.remove();
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal();
            });
            document.getElementById('admin-close-btn').onclick = closeModal;

            document.getElementById('admin-logout-btn').onclick = async () => {
                await this.logout();
            };

            saveBtn.onclick = async () => {
                syncCurrentTabInputsToDraft();

                const bookTitle = draft.book_title.trim();
                const bookAuthor = draft.book_author.trim();
                const bookProgress = Math.max(0, Math.min(100, Math.round(Number(draft.book_progress) || 0)));

                const countryPt = draft.location_country_pt.trim();
                const countryEn = draft.location_country_en.trim() || countryPt;
                const region = draft.location_region.trim();

                if (!bookTitle || !bookAuthor) {
                    statusMsg.style.color = '#f87171';
                    statusMsg.textContent = t.emptyBookFields;
                    return;
                }

                if (!countryPt || !region) {
                    statusMsg.style.color = '#f87171';
                    statusMsg.textContent = t.emptyLocationFields;
                    return;
                }

                // Valida e limpa curiosidades
                const cleanedTrivia = { pt: { me: [], site: [] }, en: { me: [], site: [] } };
                for (const lang of ['pt', 'en']) {
                    for (const cat of ['me', 'site']) {
                        for (const item of draft.trivia_items[lang][cat]) {
                            const tag = item.tag.trim();
                            const text = item.text.trim();
                            if (!tag && !text) continue;
                            if (!tag || !text) {
                                statusMsg.style.color = '#f87171';
                                statusMsg.textContent = t.invalidTriviaFields;
                                return;
                            }
                            cleanedTrivia[lang][cat].push({ tag, text });
                        }
                    }
                }

                saveBtn.disabled = true;
                statusMsg.style.color = 'var(--muted, #9ca3af)';
                statusMsg.textContent = t.saving;

                const payload = {
                    book_title: bookTitle,
                    book_author: bookAuthor,
                    book_progress: bookProgress,
                    location_country_pt: countryPt,
                    location_country_en: countryEn,
                    location_region: region,
                    trivia_items: cleanedTrivia,
                    updated_at: new Date().toISOString()
                };

                const { data, error } = await sb
                    .from('portfolio_state')
                    .update(payload)
                    .eq('id', 1)
                    .select()
                    .single();

                saveBtn.disabled = false;

                if (error) {
                    statusMsg.style.color = '#f87171';
                    statusMsg.textContent = `Erro: ${error.message}`;
                    return;
                }

                applyStateToDOM(data || payload);
                statusMsg.style.color = 'var(--badge-text, #4ade80)';
                statusMsg.textContent = t.saved;
            };

            renderActiveTab();
            return true;
        }
    };

    document.addEventListener('DOMContentLoaded', async () => {
        await window.PortfolioAdmin.loadBookState();
        const authenticated = await window.PortfolioAdmin.isAuthenticated();
        notifyAuthState(authenticated);
    });
})();