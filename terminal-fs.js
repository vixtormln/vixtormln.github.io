(() => {
    const HOME_PATH = '/home/vixtormln';
    const ALL_THEMES = ['default', 'light', 'fallout', 'github', 'linkedin', 'steam', 'matrix'];

    // =========================================================================
    // ESTRUTURA DE ARQUIVOS DO TERMINAL
    // Edite aqui futuramente para adicionar pastas, logs e pistas do thriller.
    // Objeto = pasta | String = arquivo | { encrypted: true, key, cipher, content } = protegido
    // =========================================================================
    const virtualFS = {
        pt: {
            'notas': {
                'rascunho.txt': 'Nada por aqui ainda...'
            }
        },
        en: {
            'notas': {
                'draft.txt': 'Nothing here yet...'
            }
        }
    };

    const fsText = {
        pt: {
            helpHeader: 'Comandos disponíveis:',
            helpFooter: 'Atalhos: Tab / → completa  |  ↑↓ histórico  |  Ctrl+L limpa  |  Ctrl+C cancela',
            helpRows: [
                ['help', 'Mostra esta lista de comandos'],
                ['ls [-la]', 'Lista arquivos e diretórios'],
                ['cd <pasta>', 'Entra em um diretório'],
                ['cat <arquivo>', 'Exibe o conteúdo de um arquivo'],
                ['tree [-a]', 'Mostra a árvore de diretórios'],
                ['pwd', 'Exibe o caminho atual'],
                ['grep <termo> <alvo>', 'Busca texto em arquivos'],
                ['decode <base64>', 'Decodifica uma string Base64'],
                ['decrypt <arq> <chave>', 'Descriptografa arquivo protegido'],
                ['theme [list]', 'Altera ou lista os temas'],
                ['debug [list]', 'Ferramentas de depuração'],
                ['whoami / history', 'Usuário atual e histórico'],
                ['clear / exit', 'Limpa a tela ou fecha o terminal']
            ],
            helpFalloutRow: ['hack', 'Inicia o terminal Termlink'],
            helpAdminRows: [
                ['admin', 'Abre o painel administrativo'],
                ['logout', 'Encerra a sessão administrativa']
            ],
            noSuchFile: 'Arquivo ou diretório não encontrado.',
            notADir: 'Não é um diretório.',
            isADir: 'É um diretório. Use ls ou cd para abrir.',
            emptyDir: '(diretório vazio)',
            catUsage: 'Uso: cat <arquivo>',
            grepUsage: 'Uso: grep <termo> <arquivo_ou_pasta>',
            grepNoMatch: 'Nenhuma correspondência encontrada.',
            decodeUsage: 'Uso: decode <texto_base64>',
            decodeInvalid: 'Erro: sequência Base64 inválida.',
            decryptUsage: 'Uso: decrypt <arquivo.enc> <chave>',
            decryptNotEnc: 'Este arquivo não está criptografado.',
            decryptWrongKey: 'Acesso negado: chave incorreta.',
            decryptSuccess: 'Arquivo descriptografado:',
            encryptedBanner: '[ARQUIVO CRIPTOGRAFADO — AES-256]',
            encryptedHint: 'Use: decrypt',
            historyEmpty: 'Nenhum comando registrado nesta sessão.'
        },
        en: {
            helpHeader: 'Available commands:',
            helpFooter: 'Shortcuts: Tab / → complete  |  ↑↓ history  |  Ctrl+L clear  |  Ctrl+C cancel',
            helpRows: [
                ['help', 'Show this command list'],
                ['ls [-la]', 'List files and directories'],
                ['cd <folder>', 'Change current directory'],
                ['cat <file>', 'Display file contents'],
                ['tree [-a]', 'Show directory tree'],
                ['pwd', 'Print working directory'],
                ['grep <term> <target>', 'Search text inside files'],
                ['decode <base64>', 'Decode a Base64 string'],
                ['decrypt <file> <key>', 'Decrypt a protected file'],
                ['theme [list]', 'Switch or list themes'],
                ['debug [list]', 'Debugging tools'],
                ['whoami / history', 'Current user and command history'],
                ['clear / exit', 'Clear screen or close terminal']
            ],
            helpFalloutRow: ['hack', 'Launch Termlink minigame'],
            helpAdminRows: [
                ['admin', 'Open admin panel'],
                ['logout', 'Sign out of admin session']
            ],
            noSuchFile: 'No such file or directory.',
            notADir: 'Not a directory.',
            isADir: 'Is a directory. Use ls or cd to open.',
            emptyDir: '(empty directory)',
            catUsage: 'Usage: cat <file>',
            grepUsage: 'Usage: grep <term> <file_or_folder>',
            grepNoMatch: 'No matches found.',
            decodeUsage: 'Usage: decode <base64_string>',
            decodeInvalid: 'Error: invalid Base64 string.',
            decryptUsage: 'Usage: decrypt <file.enc> <key>',
            decryptNotEnc: 'This file is not encrypted.',
            decryptWrongKey: 'Access denied: invalid decryption key.',
            decryptSuccess: 'File decrypted:',
            encryptedBanner: '[ENCRYPTED FILE — AES-256]',
            encryptedHint: 'Use: decrypt',
            historyEmpty: 'No commands recorded in this session.'
        }
    };

    let cwdSegments = [];
    let prevCwdSegments = [];
    let commandHistory = [];
    let historyCursor = -1;

    const getT = (lang) => fsText[lang] || fsText.pt;
    const getRoot = (lang) => virtualFS[lang] || virtualFS.pt;
    const isDir = (node) => node !== null && typeof node === 'object' && !node.encrypted;
    const isEnc = (node) => node !== null && typeof node === 'object' && node.encrypted === true;

    function getDisplayPath(segments = cwdSegments) {
        return segments.length === 0 ? '~' : `~/${segments.join('/')}`;
    }

    function getFullPath(segments = cwdSegments) {
        return segments.length === 0 ? HOME_PATH : `${HOME_PATH}/${segments.join('/')}`;
    }

    function resetCwd() {
        cwdSegments = [];
        prevCwdSegments = [];
    }

    function recordHistory(raw) {
        if (commandHistory[commandHistory.length - 1] !== raw) {
            commandHistory.push(raw);
        }
        historyCursor = -1;
    }

    function navigateHistory(delta) {
        if (commandHistory.length === 0) return null;
        if (delta > 0) {
            if (historyCursor < commandHistory.length - 1) historyCursor++;
            return commandHistory[commandHistory.length - 1 - historyCursor];
        }
        if (historyCursor < 0) return null;
        historyCursor--;
        return historyCursor >= 0 ? commandHistory[commandHistory.length - 1 - historyCursor] : '';
    }

    function resolvePath(rawPath, lang) {
        let cleaned = (rawPath || '.').trim();
        let segments;

        if (!cleaned || cleaned === '.') {
            segments = [...cwdSegments];
        } else if (cleaned === '~' || cleaned === HOME_PATH) {
            segments = [];
        } else if (cleaned.startsWith('~/')) {
            segments = [];
            cleaned = cleaned.slice(2);
        } else if (cleaned.startsWith(`${HOME_PATH}/`)) {
            segments = [];
            cleaned = cleaned.slice(HOME_PATH.length + 1);
        } else if (cleaned.startsWith('/')) {
            segments = [];
            cleaned = cleaned.slice(1);
        } else {
            segments = [...cwdSegments];
        }

        if (rawPath && rawPath !== '~' && rawPath !== HOME_PATH) {
            for (const part of cleaned.split('/').filter(Boolean)) {
                if (part === '.') continue;
                if (part === '..') {
                    if (segments.length > 0) segments.pop();
                } else {
                    segments.push(part);
                }
            }
        }

        let current = getRoot(lang);
        for (const seg of segments) {
            if (!isDir(current) || !Object.prototype.hasOwnProperty.call(current, seg)) {
                return null;
            }
            current = current[seg];
        }

        return {
            segments,
            name: segments.length === 0 ? '~' : segments[segments.length - 1],
            node: current
        };
    }

    function formatInline(text) {
        const frag = document.createDocumentFragment();
        const pattern = new RegExp('(\\*\\*[^*]+\\*\\*|`[^`]+`|\\*[^*]+\\*)', 'g');
        let lastIndex = 0;
        let match;

        while ((match = pattern.exec(text)) !== null) {
            if (match.index > lastIndex) {
                frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            }
            const token = match[0];
            if (token.startsWith('**') && token.endsWith('**')) {
                const strong = document.createElement('strong');
                strong.style.color = 'var(--term-accent)';
                strong.textContent = token.slice(2, -2);
                frag.appendChild(strong);
            } else if (token.startsWith('`') && token.endsWith('`')) {
                const code = document.createElement('code');
                code.textContent = token.slice(1, -1);
                code.style.padding = '1px 5px';
                code.style.borderRadius = '4px';
                code.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                code.style.color = 'var(--term-accent)';
                frag.appendChild(code);
            } else if (token.startsWith('*') && token.endsWith('*')) {
                const em = document.createElement('em');
                em.textContent = token.slice(1, -1);
                frag.appendChild(em);
            }
            lastIndex = pattern.lastIndex;
        }

        if (lastIndex < text.length) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        return frag;
    }

    function renderMarkdown(content, outputEl) {
        content.split('\n').forEach((line) => {
            const div = document.createElement('div');
            div.className = 'term-line';

            if (line.startsWith('# ')) {
                div.classList.add('accent');
                div.style.fontSize = '0.96rem';
                div.style.marginTop = '4px';
                div.textContent = line.slice(2);
            } else if (line.startsWith('## ')) {
                div.classList.add('accent');
                div.style.marginTop = '4px';
                div.textContent = `▸ ${line.slice(3)}`;
            } else if (line.startsWith('- ')) {
                div.appendChild(document.createTextNode('  • '));
                div.appendChild(formatInline(line.slice(2)));
            } else {
                div.appendChild(formatInline(line));
            }

            outputEl.appendChild(div);
        });
        outputEl.scrollTop = outputEl.scrollHeight;
    }

    function renderPlain(content, isLog, ctx) {
        content.split('\n').forEach((line) => {
            if (isLog && (line.includes('[WARN]') || line.includes('[ERROR]'))) {
                ctx.appendLine(line, 'accent');
            } else if (isLog && line.includes('[AUTH]')) {
                const div = document.createElement('div');
                div.className = 'term-line';
                div.style.color = '#38bdf8';
                div.textContent = line;
                ctx.outputEl.appendChild(div);
            } else {
                ctx.appendLine(line);
            }
        });
        ctx.outputEl.scrollTop = ctx.outputEl.scrollHeight;
    }

    function renderHelp(ctx) {
        const t = getT(ctx.lang);
        ctx.appendLine(t.helpHeader, 'accent');

        const rows = [...t.helpRows];
        if (ctx.unlockedThemes.includes('fallout')) {
            rows.push(t.helpFalloutRow);
        }
        if (ctx.isAdmin) {
            rows.push(...t.helpAdminRows);
        }

        rows.forEach(([cmdLabel, desc]) => {
            const row = document.createElement('div');
            row.className = 'term-line help-row';

            const cmdSpan = document.createElement('span');
            cmdSpan.className = 'help-cmd';
            cmdSpan.textContent = `  ${cmdLabel}`;

            const descSpan = document.createElement('span');
            descSpan.className = 'help-desc';
            descSpan.textContent = desc;

            row.appendChild(cmdSpan);
            row.appendChild(descSpan);
            ctx.outputEl.appendChild(row);
        });

        ctx.appendLine(t.helpFooter, 'muted');
        ctx.outputEl.scrollTop = ctx.outputEl.scrollHeight;
    }

    function cmdLs(args, ctx) {
        const t = getT(ctx.lang);
        let showHidden = false;
        let longFormat = false;
        let targetPath = '.';

        for (const arg of args) {
            if (arg.startsWith('-') && arg.length > 1) {
                if (arg.includes('a')) showHidden = true;
                if (arg.includes('l')) longFormat = true;
            } else {
                targetPath = arg;
            }
        }

        const resolved = resolvePath(targetPath, ctx.lang);
        if (!resolved) {
            ctx.appendLine(`ls: ${targetPath}: ${t.noSuchFile}`, 'muted');
            return;
        }
        if (!isDir(resolved.node)) {
            ctx.appendLine(resolved.name);
            return;
        }

        const entries = Object.keys(resolved.node)
            .filter((name) => showHidden || !name.startsWith('.'))
            .sort((a, b) => {
                const aDir = isDir(resolved.node[a]);
                const bDir = isDir(resolved.node[b]);
                return aDir !== bDir ? (aDir ? -1 : 1) : a.localeCompare(b);
            });

        if (entries.length === 0) {
            ctx.appendLine(t.emptyDir, 'muted');
            return;
        }

        if (longFormat) {
            entries.forEach((name) => {
                const child = resolved.node[name];
                const dir = isDir(child);
                const perms = dir ? 'drwxr-xr-x' : '-rw-r--r--';
                const len = dir ? 4096 : (isEnc(child) ? child.cipher.length : String(child).length);
                const row = document.createElement('div');
                row.className = 'term-line';

                const meta = document.createElement('span');
                meta.className = 'muted';
                meta.textContent = `${perms}  vixtormln  ${String(len).padStart(5, ' ')}  `;

                const label = document.createElement('span');
                if (dir) label.className = 'accent';
                label.textContent = dir ? `${name}/` : name;

                row.appendChild(meta);
                row.appendChild(label);
                ctx.outputEl.appendChild(row);
            });
            ctx.outputEl.scrollTop = ctx.outputEl.scrollHeight;
            return;
        }

        const row = document.createElement('div');
        row.className = 'term-line';
        entries.forEach((name, idx) => {
            const dir = isDir(resolved.node[name]);
            const span = document.createElement('span');
            if (dir) span.className = 'accent';
            span.textContent = dir ? `${name}/` : name;
            row.appendChild(span);
            if (idx < entries.length - 1) row.appendChild(document.createTextNode('   '));
        });
        ctx.outputEl.appendChild(row);
        ctx.outputEl.scrollTop = ctx.outputEl.scrollHeight;
    }

    function cmdCd(args, ctx) {
        const t = getT(ctx.lang);
        const target = args[0] || '~';

        if (target === '-') {
            const tmp = [...cwdSegments];
            cwdSegments = [...prevCwdSegments];
            prevCwdSegments = tmp;
            ctx.updateChrome();
            ctx.appendLine(getFullPath(), 'muted');
            return;
        }

        const resolved = resolvePath(target, ctx.lang);
        if (!resolved) {
            ctx.appendLine(`cd: ${target}: ${t.noSuchFile}`, 'muted');
            return;
        }
        if (!isDir(resolved.node)) {
            ctx.appendLine(`cd: ${target}: ${t.notADir}`, 'muted');
            return;
        }

        prevCwdSegments = [...cwdSegments];
        cwdSegments = resolved.segments;
        ctx.updateChrome();
    }

    function cmdCat(args, ctx) {
        const t = getT(ctx.lang);
        const target = args[0];
        if (!target) {
            ctx.appendLine(t.catUsage, 'muted');
            return;
        }

        const resolved = resolvePath(target, ctx.lang);
        if (!resolved) {
            ctx.appendLine(`cat: ${target}: ${t.noSuchFile}`, 'muted');
            return;
        }
        if (isDir(resolved.node)) {
            ctx.appendLine(`cat: ${target}: ${t.isADir}`, 'muted');
            return;
        }
        if (isEnc(resolved.node)) {
            ctx.appendLine(t.encryptedBanner, 'accent');
            ctx.appendLine(resolved.node.cipher, 'muted');
            ctx.appendLine(`${t.encryptedHint} ${target} <chave>`, 'muted');
            return;
        }

        const content = String(resolved.node);
        if (resolved.name.endsWith('.md')) {
            renderMarkdown(content, ctx.outputEl);
        } else {
            renderPlain(content, resolved.name.endsWith('.log'), ctx);
        }
    }

    function cmdTree(args, ctx) {
        const t = getT(ctx.lang);
        let showHidden = false;
        let targetPath = '.';

        for (const arg of args) {
            if (arg === '-a') showHidden = true;
            else targetPath = arg;
        }

        const resolved = resolvePath(targetPath, ctx.lang);
        if (!resolved) {
            ctx.appendLine(`tree: ${targetPath}: ${t.noSuchFile}`, 'muted');
            return;
        }

        ctx.appendLine(getDisplayPath(resolved.segments), 'accent');
        if (!isDir(resolved.node)) return;

        function walk(node, prefix) {
            const keys = Object.keys(node)
                .filter((k) => showHidden || !k.startsWith('.'))
                .sort((a, b) => {
                    const aDir = isDir(node[a]);
                    const bDir = isDir(node[b]);
                    return aDir !== bDir ? (aDir ? -1 : 1) : a.localeCompare(b);
                });

            keys.forEach((key, idx) => {
                const isLast = idx === keys.length - 1;
                const child = node[key];
                const dir = isDir(child);
                ctx.appendLine(`${prefix}${isLast ? '└── ' : '├── '}${dir ? `${key}/` : key}`, dir ? 'accent' : '');
                if (dir) walk(child, prefix + (isLast ? '    ' : '│   '));
            });
        }

        walk(resolved.node, '');
    }

    function cmdGrep(args, ctx) {
        const t = getT(ctx.lang);
        if (args.length < 2) {
            ctx.appendLine(t.grepUsage, 'muted');
            return;
        }

        const needle = args[0].replace(/^["']|["']$/g, '').toLowerCase();
        const target = args[1];
        const resolved = resolvePath(target, ctx.lang);

        if (!resolved) {
            ctx.appendLine(`grep: ${target}: ${t.noSuchFile}`, 'muted');
            return;
        }

        let matches = 0;
        function search(node, label) {
            if (isDir(node)) {
                Object.keys(node).forEach((k) => search(node[k], label ? `${label}/${k}` : k));
                return;
            }
            const text = isEnc(node) ? node.cipher : String(node);
            text.split('\n').forEach((line, idx) => {
                if (line.toLowerCase().includes(needle)) {
                    matches++;
                    ctx.appendLine(`${label ? `${label}:${idx + 1}: ` : `${idx + 1}: `}${line}`);
                }
            });
        }

        search(resolved.node, isDir(resolved.node) ? resolved.name : '');
        if (matches === 0) ctx.appendLine(t.grepNoMatch, 'muted');
    }

    function cmdDecode(args, ctx) {
        const t = getT(ctx.lang);
        const payload = args.filter((a) => a !== '-d' && a !== '--decode')[0];
        if (!payload) {
            ctx.appendLine(t.decodeUsage, 'muted');
            return;
        }
        try {
            const binary = atob(payload.trim());
            const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
            ctx.appendLine(new TextDecoder('utf-8').decode(bytes), 'accent');
        } catch {
            ctx.appendLine(t.decodeInvalid, 'muted');
        }
    }

    function cmdDecrypt(args, ctx) {
        const t = getT(ctx.lang);
        if (args.length < 2) {
            ctx.appendLine(t.decryptUsage, 'muted');
            return;
        }
        const resolved = resolvePath(args[0], ctx.lang);
        if (!resolved) {
            ctx.appendLine(`decrypt: ${args[0]}: ${t.noSuchFile}`, 'muted');
            return;
        }
        if (!isEnc(resolved.node)) {
            ctx.appendLine(t.decryptNotEnc, 'muted');
            return;
        }
        if (args[1] !== resolved.node.key) {
            ctx.appendLine(t.decryptWrongKey, 'muted');
            return;
        }
        ctx.appendLine(t.decryptSuccess, 'accent');
        renderMarkdown(resolved.node.content, ctx.outputEl);
    }

    function exec(raw, ctx) {
        const parts = raw.trim().split(/\s+/);
        const cmdName = parts[0].toLowerCase();
        const args = parts.slice(1);
        const t = getT(ctx.lang);

        if (cmdName === 'pwd') {
            ctx.appendLine(getFullPath(), 'accent');
            return true;
        }
        if (cmdName === 'whoami') {
            ctx.appendLine(ctx.isAdmin ? 'root' : 'vixtormln', 'accent');
            return true;
        }
        if (cmdName === 'ls') {
            cmdLs(args, ctx);
            return true;
        }
        if (cmdName === 'cd') {
            cmdCd(args, ctx);
            return true;
        }
        if (cmdName === 'cat') {
            cmdCat(args, ctx);
            return true;
        }
        if (cmdName === 'tree') {
            cmdTree(args, ctx);
            return true;
        }
        if (cmdName === 'grep') {
            cmdGrep(args, ctx);
            return true;
        }
        if (cmdName === 'decode' || cmdName === 'base64') {
            cmdDecode(args, ctx);
            return true;
        }
        if (cmdName === 'decrypt') {
            cmdDecrypt(args, ctx);
            return true;
        }
        if (cmdName === 'history') {
            if (commandHistory.length === 0) {
                ctx.appendLine(t.historyEmpty, 'muted');
            } else {
                commandHistory.forEach((entry, idx) => {
                    ctx.appendLine(`  ${String(idx + 1).padStart(2, ' ')}  ${entry}`, 'muted');
                });
            }
            return true;
        }
        if (cmdName === 'help') {
            renderHelp(ctx);
            return true;
        }
        return false;
    }

    function getMatchList(value, ctx) {
        if (!value || /^\s/.test(value)) return { candidates: [], typedTail: '' };

        const endsWithSpace = /\s$/.test(value);
        const tokens = value.trim().split(/\s+/);

        // 1. Comando principal
        if (tokens.length === 1 && !endsWithSpace) {
            const partial = tokens[0].toLowerCase();
            const cmds = [
                'help', 'ls', 'cd', 'cat', 'tree', 'grep', 'decode',
                'decrypt', 'theme', 'debug', 'ping', 'whoami', 'history',
                'clear', 'exit'
            ];
            if (ctx.unlockedThemes.includes('fallout')) cmds.push('hack');
            if (ctx.isAdmin) cmds.push('admin', 'logout');

            const candidates = cmds.filter((c) => c.startsWith(partial) && c !== partial);
            return { candidates, typedTail: partial };
        }

        const cmd = tokens[0].toLowerCase();
        const currentArg = endsWithSpace ? '' : tokens[tokens.length - 1];

        // 2. Subcomandos de theme
        if (cmd === 'theme' && (tokens.length === 1 || (tokens.length === 2 && !endsWithSpace))) {
            const partial = currentArg.toLowerCase();
            const candidates = [...ALL_THEMES, 'list'].filter((o) => o.startsWith(partial) && o !== partial);
            return { candidates, typedTail: partial };
        }

        // 3. Subcomandos de debug
        if (cmd === 'debug' && (tokens.length === 1 || (tokens.length === 2 && !endsWithSpace))) {
            const partial = currentArg.toLowerCase();
            const candidates = ['list', 'themes'].filter((o) => o.startsWith(partial) && o !== partial);
            return { candidates, typedTail: partial };
        }

        // 4. Caminhos de arquivos e pastas
        const pathCmds = new Set(['ls', 'cd', 'cat', 'tree', 'grep', 'decrypt']);
        if (!pathCmds.has(cmd)) return { candidates: [], typedTail: '' };
        if (cmd === 'grep' && ((tokens.length === 1 && endsWithSpace) || (tokens.length === 2 && !endsWithSpace))) {
            return { candidates: [], typedTail: '' };
        }
        if (cmd === 'decrypt' && ((tokens.length === 2 && endsWithSpace) || tokens.length >= 3)) {
            return { candidates: [], typedTail: '' };
        }

        const lastSlash = currentArg.lastIndexOf('/');
        const dirPart = lastSlash >= 0 ? currentArg.slice(0, lastSlash + 1) : '';
        const namePart = lastSlash >= 0 ? currentArg.slice(lastSlash + 1) : currentArg;

        const targetDir = resolvePath(dirPart || '.', ctx.lang);
        if (!targetDir || !isDir(targetDir.node)) return { candidates: [], typedTail: '' };

        const showDots = namePart.startsWith('.');
        const candidates = Object.keys(targetDir.node)
            .filter((name) => (showDots || !name.startsWith('.')) && name.startsWith(namePart))
            .filter((name) => cmd !== 'cd' || isDir(targetDir.node[name]))
            .sort()
            .map((name) => (isDir(targetDir.node[name]) ? `${name}/` : name))
            .filter((item) => item !== namePart);

        return { candidates, typedTail: namePart };
    }

    // Retorna a sugestão inline completa (ex: "help" quando o usuário digita "h")
    function getSuggestion(value, ctx) {
        const { candidates, typedTail } = getMatchList(value, ctx);
        if (candidates.length === 0) return '';
        const best = candidates[0];
        return value + best.slice(typedTail.length);
    }

    // Completa pelo Tab (ou retorna lista para exibir opções múltiplas)
    function autocomplete(value, ctx) {
        const { candidates, typedTail } = getMatchList(value, ctx);
        if (candidates.length === 0) return null;

        if (candidates.length === 1) {
            const best = candidates[0];
            const addSpace = !best.endsWith('/');
            return value + best.slice(typedTail.length) + (addSpace ? ' ' : '');
        }

        // Prefixo em comum quando há várias opções
        let lcp = candidates[0];
        for (let i = 1; i < candidates.length; i++) {
            while (!candidates[i].startsWith(lcp) && lcp.length > 0) {
                lcp = lcp.slice(0, -1);
            }
        }

        if (lcp.length > typedTail.length) {
            return value + lcp.slice(typedTail.length);
        }

        ctx.appendLine(candidates.join('   '), 'muted');
        return null;
    }

    window.TerminalFS = {
        getDisplayPath,
        resetCwd,
        recordHistory,
        navigateHistory,
        exec,
        getSuggestion,
        autocomplete
    };
})();