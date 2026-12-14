(() => {
    const THEME_KEY = 'vixtormln_theme_v2';
    const UNLOCKED_KEY = 'vixtormln_unlocked_themes_v2';
    const LANG_KEY = 'vixtormln_lang_v1';
    const PET_VISIBLE_KEY = 'vixtormln_pet_visible_v1';
    const SIDEBAR_KEY = 'vixtormln_sidebar_collapsed_v1';

    const TAB_ORDER = ['home', 'about', 'test'];
    const ALL_THEMES = ['default', 'light', 'fallout', 'github', 'linkedin', 'steam', 'matrix'];

    // Dicionário PT-BR / EN
    const translations = {
        pt: {
            sidebarTitle: 'Portfólio',
            navHome: 'Início',
            navAbout: 'Sobre',
            navTest: 'Teste',
            navSettings: 'Configurações',
            langName: 'Português (PT-BR)',
            settingsTitle: 'Configurações',
            themeTitle: 'Aparência e Temas',
            themeDefault: 'Padrão',
            themeLight: 'Claro',
            extrasTitle: 'Extras',
            petToggle: 'Exibir pet na barra inferior',
            badge: 'Em construção',
            bio: 'Desenvolvedor em formação explorando programação, mods e projetos interativos.',
            cvBtn: 'Currículo (em breve)',
            aboutBadge: 'Perfil',
            aboutTitle: 'Sobre',
            aboutSubtitle: 'Um pouco sobre mim e segredos pelo portfólio.',
            bookPill: 'O que estou lendo',
            bookTitle: 'O Guia do Mochileiro das Galáxias',
            bookAuthor: 'por Douglas Adams',
            bookProgressLabel: 'Progresso',
            locationPill: 'Localização',
            locationCountry: 'Brasil',
            locationRegion: 'Rio de Janeiro, RJ',
            triviaCatMe: 'Sobre mim',
            triviaCatSite: 'Sobre o site',
            triviaViewAll: 'Ver todos',
            triviaModalTitle: 'Todas as curiosidades',
            testBadge: 'Ambiente de testes',
            testTitle: 'Página de Teste',
            testSubtitle: 'Esta é uma seção provisória criada para testar a transição entre páginas e o deslizamento do indicador lateral.',
            testCardTag: 'Bloco de exemplo',
            testCardBody: 'Conteúdo genérico de preenchimento para simular o comportamento da terceira aba no layout. Futuramente este espaço poderá receber projetos, experimentos interativos ou notas técnicas.',
            hintFallout: 'Tema bloqueado! Descubra o comando no terminal.',
            hintGithub: 'Tema bloqueado! Clique no botão GitHub na página inicial para desbloquear.',
            hintLinkedin: 'Tema bloqueado! Clique no botão Linkedin na página inicial para desbloquear.',
            hintSteam: 'Tema bloqueado! Clique no botão Steam na página inicial para desbloquear.',
            hintMatrix: 'Tema bloqueado! Descubra o comando no terminal.',
            unlockedPrefix: 'Novo tema desbloqueado:',
            resetThemesToast: 'Progresso dos temas resetado.',
            termWelcome: "Digite 'help' para ver os comandos disponíveis.",
            termHelp: 'Comandos: ping, theme, debug, clear, exit, help',
            termHelpFallout: 'Comandos: hack, ping, theme, debug, clear, exit, help',
            termSecret: 'Dica: há comandos ocultos no terminal, descubra-os explorando o site.',
            termThemeInvalid: "Uso: theme <nome> (ex: theme default) ou 'theme list' para listar.",
            termThemeListHeader: 'Temas disponíveis:',
            termThemeLockedTag: '[bloqueado]',
            termThemeApplied: 'Tema alterado para:',
            termDebugInvalid: "Sintaxe incompleta ou inválida. Digite 'debug list' para ver os comandos disponíveis.",
            termDebugListHeader: 'Comandos debug disponíveis:',
            termResetConfirm: 'Isso resetará seu progresso e os temas voltarão a ficar bloqueados, isso está certo? (S / N)',
            termResetPromptInvalid: 'Responda com S (Sim) ou N (Não).',
            termResetCancelled: 'Operação cancelada.',
            matrixPrompt: 'A escolha é sua.',
            matrixBlueBtn: 'Azul',
            matrixRedBtn: 'Vermelho',
            matrixTimeoutQuote: 'Eu só posso lhe mostrar a porta. Você é quem tem que atravessá-la.',
            termResetDone: 'Progresso de desbloqueio dos temas resetado para o padrão.',
            termUnknown: 'Comando não encontrado. Digite help.',
            authAuthenticating: 'Autenticando...',
            authAlreadyLogged: "[OK] Sessão administrativa já está ativa. Digite 'admin' para abrir o painel ou 'logout' para sair.",
            authSuccessPrefix: '[OK] Sessão iniciada como',
            authSuccessSuffix: "Digite 'admin' para abrir o painel.",
            authFailedPrefix: '[ERRO] Falha na autenticação:',
            adminDenied: "[ERRO] Acesso negado. Execute 'login' primeiro.",
            adminOpened: '[OK] Painel administrativo aberto.',
            logoutDone: '[OK] Sessão administrativa encerrada.',
            robcoPassReq: 'Senha Necessária',
            robcoAttempts: 'Tentativas Restantes:',
            robcoDenied: '> Acesso negado.',
            robcoAccepted: '> Senha aceita.',
            robcoPlayAgain: "> Digite 'hack' para jogar novamente ou 'help' para comandos.",
            robcoLocked: '> TERMINAL BLOQUEADO — REINICIANDO TERMLINK...',
            robcoDudRemoved: '> Senha falsa removida.',
            robcoReplenished: '> Tentativas restauradas.',
            robcoHintLine: "Clique em uma palavra ou digite a senha ('exit' para sair).",
            robcoAborted: '> Hacking do Termlink encerrado.'
        },
        en: {
            sidebarTitle: 'Portfolio',
            navHome: 'Home',
            navAbout: 'About',
            navTest: 'Test',
            navSettings: 'Settings',
            langName: 'English (EN)',
            settingsTitle: 'Settings',
            themeTitle: 'Appearance & Themes',
            themeDefault: 'Default',
            themeLight: 'Light',
            extrasTitle: 'Extras',
            petToggle: 'Show taskbar pet',
            badge: 'Under construction',
            bio: 'Developer in training exploring programming, game mods, and interactive projects.',
            cvBtn: 'Resume (coming soon)',
            aboutBadge: 'Profile',
            aboutTitle: 'About',
            aboutSubtitle: 'A little about me and secrets across the portfolio.',
            bookPill: 'Currently reading',
            bookTitle: "The Hitchhiker's Guide to the Galaxy",
            bookAuthor: 'by Douglas Adams',
            bookProgressLabel: 'Progress',
            locationPill: 'Location',
            locationCountry: 'Brazil',
            locationRegion: 'Rio de Janeiro, RJ',
            triviaCatMe: 'About me',
            triviaCatSite: 'About the site',
            triviaViewAll: 'View all',
            triviaModalTitle: 'All trivia',
            testBadge: 'Test environment',
            testTitle: 'Test Page',
            testSubtitle: 'This is a temporary section created to test page transitions and the sliding sidebar indicator.',
            testCardTag: 'Sample block',
            testCardBody: 'Generic placeholder content used to simulate how the third tab behaves in the layout. In the future, this space can host projects, interactive experiments, or technical notes.',
            hintFallout: 'Theme locked! Discover the command in the terminal.',
            hintGithub: 'Theme locked! Click the GitHub button on the home page to unlock.',
            hintLinkedin: 'Theme locked! Click the Linkedin button on the home page to unlock.',
            hintSteam: 'Theme locked! Click the Steam button on the home page to unlock.',
            hintMatrix: 'Theme locked! Discover the command in the terminal.',
            unlockedPrefix: 'New theme unlocked:',
            resetThemesToast: 'Theme unlock progress reset.',
            termWelcome: "Type 'help' to list available commands.",
            termHelp: 'Commands: ping, theme, debug, clear, exit, help',
            termHelpFallout: 'Commands: hack, ping, theme, debug, clear, exit, help',
            termSecret: 'Hint: there are hidden commands in the terminal — discover them by exploring the site.',
            termThemeInvalid: "Usage: theme <name> (e.g., theme default) or 'theme list' to list.",
            termThemeListHeader: 'Available themes:',
            termThemeLockedTag: '[locked]',
            termThemeApplied: 'Theme switched to:',
            termDebugInvalid: "Incomplete or invalid syntax. Type 'debug list' to view available commands.",
            termDebugListHeader: 'Available debug commands:',
            termResetConfirm: 'This will reset your progress and all themes will be locked again, is that okay? (Y / N)',
            termResetPromptInvalid: 'Please reply with Y (Yes) or N (No).',
            termResetCancelled: 'Operation cancelled.',
            matrixPrompt: 'The choice is yours.',
            matrixBlueBtn: 'Blue',
            matrixRedBtn: 'Red',
            matrixTimeoutQuote: "I can only show you the door. You're the one that has to walk through it.",
            termResetDone: 'Theme unlock progress has been reset to default.',
            termUnknown: 'Command not found. Type help.',
            authAuthenticating: 'Authenticating...',
            authAlreadyLogged: "[OK] Admin session is already active. Type 'admin' to open the panel or 'logout' to sign out.",
            authSuccessPrefix: '[OK] Signed in as',
            authSuccessSuffix: "Type 'admin' to open the panel.",
            authFailedPrefix: '[ERROR] Authentication failed:',
            adminDenied: "[ERROR] Access denied. Run 'login' first.",
            adminOpened: '[OK] Admin panel opened.',
            logoutDone: '[OK] Admin session closed.',
            robcoPassReq: 'Password Required',
            robcoAttempts: 'Attempts Remaining:',
            robcoDenied: '> Entry denied.',
            robcoAccepted: '> Password accepted.',
            robcoPlayAgain: "> Type 'hack' to play again or 'help' for commands.",
            robcoLocked: '> TERMINAL LOCKED — REBOOTING TERMLINK...',
            robcoDudRemoved: '> Dud removed.',
            robcoReplenished: '> Allowance replenished.',
            robcoHintLine: "Click a word or type the password ('exit' to quit).",
            robcoAborted: '> Termlink hacking aborted.'
        }
    };

    // Curiosidades divididas entre "Sobre mim" e "Sobre o site"
    const defaultTriviaItems = {
        pt: {
            me: [
                {
                    tag: 'Músicas',
                    text: 'Minhas bandas favoritas são Deftones e My Chemical Romance — trilha sonora oficial enquanto programo ou mexo em projetos.'
                },
                {
                    tag: 'Interesses',
                    text: 'Gosto de explorar mods de jogos, interfaces retrô e pequenos easter eggs escondidos em aplicações web.'
                }
            ],
            site: [
                {
                    tag: 'Terminal',
                    text: 'Há comandos ocultos no terminal, descubra-os explorando o site.'
                },
                {
                    tag: 'Terminal',
                    text: 'Se o terminal possuir um par de sinais gráficos, removê-los vai retirar as opções incorretas de senha ou aumentará o número de chances para adivinhar a palavra. Os sinais gráficos são: {}, [], <> e ().'
                },
                {
                    tag: 'Temas',
                    text: 'Quase todos os temas deste portfólio são desbloqueáveis interagindo com links ou descobrindo códigos.'
                }
            ]
        },
        en: {
            me: [
                {
                    tag: 'Music',
                    text: 'My favorite bands are Deftones and My Chemical Romance — the official soundtrack while coding or tinkering with projects.'
                },
                {
                    tag: 'Interests',
                    text: 'I enjoy exploring game mods, retro interfaces, and little easter eggs hidden inside web apps.'
                }
            ],
            site: [
                {
                    tag: 'Terminal',
                    text: 'There are hidden commands in the terminal — discover them by exploring the site.'
                },
                {
                    tag: 'Terminal',
                    text: 'If the terminal has a pair of bracket symbols, removing them will eliminate incorrect password options or increase your remaining attempts to guess the word. The bracket pairs are: {}, [], <> and ().'
                },
                {
                    tag: 'Themes',
                    text: 'Almost every theme in this portfolio can be unlocked by interacting with links or discovering secret codes.'
                }
            ]
        }
    };

    let triviaItems = JSON.parse(JSON.stringify(defaultTriviaItems));

    const themeLabels = {
        default: 'Padrão',
        light: 'Claro',
        fallout: 'Fallout',
        github: 'GitHub',
        linkedin: 'Linkedin',
        steam: 'Steam',
        matrix: 'Matrix'
    };

    const falloutCommands = new Set([
        'war never changes',
        'a guerra nunca muda',
        'pipboy',
        'pip-boy',
        'vault-tec',
        'vaulttec',
    ]);

    // Pool de palavras de 7 letras para o minigame Termlink
    const ROBCO_WORD_POOL = [
        'VAULTED', 'NUCLEAR', 'SHELTER', 'ENCLAVE',
        'REACTOR', 'SYSTEMS', 'CIRCUIT', 'PIPBOYS',
        'FUSIONS', 'MUTANTS', 'PALADIN', 'TURRETS',
        'ARMORED', 'CAPTAIN', 'COMMAND', 'BUNKERS'
    ];
    const ROBCO_JUNK_CHARS = '!@#$%^&*_+-=|;:",./?~';
    const ROBCO_BRACKETS = ['(<#>)', '[+=-]', '{*!*}', '<@~@>'];

    // Elementos
    const htmlEl = document.documentElement;
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const navIndicator = document.getElementById('nav-indicator');

    const tabButtons = document.querySelectorAll('[data-tab]');
    const tabViews = {
        home: document.getElementById('view-home'),
        about: document.getElementById('view-about'),
        test: document.getElementById('view-test')
    };

    const pagePrevBtn = document.getElementById('page-prev-btn');
    const pageNextBtn = document.getElementById('page-next-btn');
    const pageDots = document.querySelectorAll('.page-dot');

    const rioClockEl = document.getElementById('rio-clock');

    const triviaBanner = document.getElementById('trivia-banner');
    const triviaCatButtons = document.querySelectorAll('[data-trivia-cat]');
    const triviaViewAllBtn = document.getElementById('trivia-view-all');
    const triviaTag = document.getElementById('trivia-tag');
    const triviaText = document.getElementById('trivia-text');
    const triviaPrev = document.getElementById('trivia-prev');
    const triviaNext = document.getElementById('trivia-next');
    const triviaDotsContainer = document.getElementById('trivia-dots');

    const triviaModal = document.getElementById('trivia-modal');
    const triviaModalClose = document.getElementById('trivia-modal-close');
    const triviaModalTabs = document.querySelectorAll('[data-modal-cat]');
    const triviaModalList = document.getElementById('trivia-modal-list');

    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const settingsClose = document.getElementById('settings-close');
    const themeCards = document.querySelectorAll('.swatch-card');
    const unlockTriggerButtons = document.querySelectorAll('[data-unlock-theme]');
    const togglePetCheckbox = document.getElementById('toggle-pet');

    const langBtn = document.getElementById('lang-btn');
    const langLabel = document.getElementById('lang-label');

    const terminalBtn = document.getElementById('terminal-btn');
    const terminalModal = document.getElementById('terminal-modal');
    const terminalWindow = terminalModal.querySelector('.terminal-window');
    const terminalClose = document.getElementById('terminal-close');
    const terminalTitle = document.getElementById('terminal-title');
    const terminalPrompt = document.getElementById('terminal-prompt');
    const terminalForm = document.getElementById('terminal-form');
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const toastContainer = document.getElementById('toast-container');

    const heroName = document.getElementById('hero-name');
    const matrixCanvas = document.getElementById('matrix-canvas');

    let currentLang = localStorage.getItem(LANG_KEY) || 'pt';
    let unlockedThemes = JSON.parse(localStorage.getItem(UNLOCKED_KEY)) || [];
    let currentTab = 'home';
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Estados do Terminal
    let robcoGame = null;
    let pendingThemeReset = false;
    let pendingMatrixChoice = false;
    let matrixChoiceTimer = null;
    let matrixForceCloseTimer = null;
    let currentGhostSuggestion = '';

    // Estados de Autenticação Admin
    let authStep = null; // null | 'email' | 'password'
    let pendingAuthEmail = '';
    let isAdminSession = false;

    // Camada de prévia inline (ghost text) ao redor do #terminal-input
    const inputWrap = document.createElement('div');
    inputWrap.className = 'terminal-input-wrap';
    terminalInput.parentNode.insertBefore(inputWrap, terminalInput);
    inputWrap.appendChild(terminalInput);

    const ghostOverlay = document.createElement('span');
    ghostOverlay.className = 'terminal-ghost';
    ghostOverlay.setAttribute('aria-hidden', 'true');

    const ghostTypedSpan = document.createElement('span');
    ghostTypedSpan.className = 'terminal-ghost-typed';

    const ghostHintSpan = document.createElement('span');
    ghostHintSpan.className = 'terminal-ghost-hint';

    ghostOverlay.appendChild(ghostTypedSpan);
    ghostOverlay.appendChild(ghostHintSpan);
    inputWrap.appendChild(ghostOverlay);

    function updateGhostPreview() {
        const val = terminalInput.value;
        if (!val || !window.TerminalFS || pendingMatrixChoice || pendingThemeReset || robcoGame || authStep) {
            currentGhostSuggestion = '';
            ghostTypedSpan.textContent = '';
            ghostHintSpan.textContent = '';
            return;
        }

        const suggestion = window.TerminalFS.getSuggestion(val, {
            lang: currentLang,
            unlockedThemes,
            isAdmin: isAdminSession
        });

        if (suggestion && suggestion.length > val.length && suggestion.startsWith(val)) {
            currentGhostSuggestion = suggestion;
            ghostTypedSpan.textContent = val;
            ghostHintSpan.textContent = suggestion.slice(val.length);
        } else {
            currentGhostSuggestion = '';
            ghostTypedSpan.textContent = '';
            ghostHintSpan.textContent = '';
        }
        ghostOverlay.scrollLeft = terminalInput.scrollLeft;
    }

    // --- Relógio ao vivo do Rio de Janeiro (GMT-3) ---
    function updateRioClock() {
        if (!rioClockEl) return;
        try {
            const now = new Date();
            const formatted = new Intl.DateTimeFormat('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).format(now);
            rioClockEl.textContent = `${formatted} (GMT-3)`;
        } catch {
            rioClockEl.textContent = 'GMT-3';
        }
    }

    // --- Notificação Toast ---
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.25s ease';
            setTimeout(() => toast.remove(), 260);
        }, 3200);
    }

    // --- 1. Sidebar Esquerda + Auto-recolhimento ---
    function applySidebarState(collapsed) {
        document.body.classList.toggle('sidebar-collapsed', collapsed);
        localStorage.setItem(SIDEBAR_KEY, String(collapsed));
    }

    sidebarToggle.addEventListener('click', () => {
        const isCollapsed = document.body.classList.contains('sidebar-collapsed');
        applySidebarState(!isCollapsed);
    });

    function setMobileSidebar(open) {
        sidebar.classList.toggle('mobile-open', open);
        sidebarBackdrop.hidden = !open;
    }

    mobileMenuBtn.addEventListener('click', () => setMobileSidebar(true));
    sidebarBackdrop.addEventListener('click', () => setMobileSidebar(false));

    document.addEventListener('click', (e) => {
        if (window.innerWidth > 640 && !document.body.classList.contains('sidebar-collapsed')) {
            if (
                !sidebar.contains(e.target) &&
                settingsModal.hidden &&
                terminalModal.hidden &&
                triviaModal.hidden &&
                !document.getElementById('portfolio-admin-modal')
            ) {
                applySidebarState(true);
            }
        }
    });

    // --- 2. Movimento vertical e visibilidade por proximidade do botão da sidebar (desktop) ---
    if (isDesktopPointer) {
        const DEFAULT_TOGGLE_Y = 22;

        document.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse' || window.innerWidth <= 640) return;

            const rect = sidebar.getBoundingClientRect();
            const isNearSidebar = e.clientX <= rect.right + 90;

            sidebar.classList.toggle('is-near', isNearSidebar);

            if (isNearSidebar) {
                const minY = 18;
                const maxY = Math.max(minY, rect.height - 44);
                const rawY = e.clientY - rect.top - 13;
                const clampedY = Math.max(minY, Math.min(maxY, rawY));
                sidebarToggle.style.setProperty('--toggle-y', `${clampedY.toFixed(1)}px`);
            } else {
                sidebarToggle.style.setProperty('--toggle-y', `${DEFAULT_TOGGLE_Y}px`);
            }
        });

        document.addEventListener('mouseleave', () => {
            sidebar.classList.remove('is-near');
            sidebarToggle.style.setProperty('--toggle-y', `${DEFAULT_TOGGLE_Y}px`);
        });
    }

    // --- 3. Navegação entre abas + Indicador deslizante na Sidebar ---
    function updateNavIndicator(tabName = currentTab) {
        if (!navIndicator) return;
        const activeBtn = document.querySelector(`.sidebar-nav .nav-item[data-tab="${tabName}"]`);
        if (!activeBtn) return;
        const offsetY = activeBtn.offsetTop + Math.round((activeBtn.offsetHeight - navIndicator.offsetHeight) / 2);
        navIndicator.style.transform = `translateY(${offsetY}px)`;
    }

    function updatePageNavState() {
        const idx = TAB_ORDER.indexOf(currentTab);
        pagePrevBtn.disabled = idx <= 0;
        pageNextBtn.disabled = idx >= TAB_ORDER.length - 1;
    }

    function switchTab(tabName, direction = 'down') {
        if (!tabViews[tabName] || tabName === currentTab) return;
        currentTab = tabName;

        tabButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        updateNavIndicator(tabName);

        pageDots.forEach((dot) => {
            dot.classList.toggle('active', dot.dataset.dotTab === tabName);
        });

        Object.entries(tabViews).forEach(([key, section]) => {
            const isTarget = key === tabName;
            section.hidden = !isTarget;
            if (isTarget) {
                section.classList.toggle('slide-from-top', direction === 'up');
            }
        });

        updatePageNavState();
        setMobileSidebar(false);
    }

    function stepTab(delta) {
        const idx = TAB_ORDER.indexOf(currentTab);
        const nextIdx = Math.max(0, Math.min(TAB_ORDER.length - 1, idx + delta));
        if (nextIdx === idx) return;
        switchTab(TAB_ORDER[nextIdx], delta > 0 ? 'down' : 'up');
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const currentIdx = TAB_ORDER.indexOf(currentTab);
            const targetIdx = TAB_ORDER.indexOf(btn.dataset.tab);
            switchTab(btn.dataset.tab, targetIdx >= currentIdx ? 'down' : 'up');
        });
    });

    pagePrevBtn.addEventListener('click', () => stepTab(-1));
    pageNextBtn.addEventListener('click', () => stepTab(1));

    let lastWheelSwitch = 0;
    let wheelDeltaAcc = 0;
    let wheelResetTimer = null;

    window.addEventListener('wheel', (e) => {
        if (
            !settingsModal.hidden ||
            !terminalModal.hidden ||
            !triviaModal.hidden ||
            document.getElementById('portfolio-admin-modal') ||
            sidebar.classList.contains('mobile-open')
        ) {
            return;
        }

        const doc = document.documentElement;
        const canScrollDown = Math.ceil(window.scrollY + window.innerHeight) < doc.scrollHeight - 4;
        const canScrollUp = window.scrollY > 4;

        if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) {
            return;
        }

        wheelDeltaAcc += e.deltaY;
        clearTimeout(wheelResetTimer);
        wheelResetTimer = setTimeout(() => {
            wheelDeltaAcc = 0;
        }, 180);

        const now = Date.now();
        if (Math.abs(wheelDeltaAcc) >= 55 && now - lastWheelSwitch > 650) {
            const dir = wheelDeltaAcc > 0 ? 1 : -1;
            wheelDeltaAcc = 0;
            const idx = TAB_ORDER.indexOf(currentTab);
            const nextIdx = idx + dir;
            if (nextIdx >= 0 && nextIdx < TAB_ORDER.length) {
                lastWheelSwitch = now;
                stepTab(dir);
            }
        }
    }, { passive: true });

    // --- 4. Banner Rotativo de Curiosidades + Modal "Ver todos" ---
    let triviaCategory = 'me';
    let triviaModalCategory = 'me';
    let triviaIndex = 0;
    let triviaInterval = null;
    let triviaPaused = false;

    function renderTrivia(index, animate = true) {
        const langGroup = triviaItems[currentLang] || triviaItems.pt;
        const list = langGroup[triviaCategory] || langGroup.me || [];

        triviaCatButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.triviaCat === triviaCategory);
        });

        if (list.length === 0) {
            triviaTag.textContent = '';
            triviaText.textContent = '';
            triviaDotsContainer.innerHTML = '';
            return;
        }

        triviaIndex = (index + list.length) % list.length;
        const item = list[triviaIndex];

        const updateContent = () => {
            triviaTag.textContent = item.tag;
            triviaText.textContent = item.text;
            triviaText.classList.remove('is-fading');
        };

        if (animate) {
            triviaText.classList.add('is-fading');
            setTimeout(updateContent, 180);
        } else {
            updateContent();
        }

        triviaDotsContainer.innerHTML = '';
        list.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = `trivia-dot ${idx === triviaIndex ? 'active' : ''}`.trim();
            dot.setAttribute('aria-label', `Curiosidade ${idx + 1}`);
            dot.addEventListener('click', () => {
                renderTrivia(idx, true);
                restartTriviaTimer();
            });
            triviaDotsContainer.appendChild(dot);
        });
    }

    function renderTriviaModal(cat = triviaModalCategory) {
        triviaModalCategory = cat;
        const langGroup = triviaItems[currentLang] || triviaItems.pt;
        const list = langGroup[cat] || langGroup.me || [];

        triviaModalTabs.forEach((tab) => {
            tab.classList.toggle('active', tab.dataset.modalCat === cat);
        });

        triviaModalList.innerHTML = '';
        list.forEach((item) => {
            const row = document.createElement('div');
            row.className = 'trivia-row-item';

            const tag = document.createElement('span');
            tag.className = 'trivia-row-tag';
            tag.textContent = item.tag;

            const text = document.createElement('p');
            text.className = 'trivia-row-text';
            text.textContent = item.text;

            row.appendChild(tag);
            row.appendChild(text);
            triviaModalList.appendChild(row);
        });
    }

    function openTriviaModal() {
        setMobileSidebar(false);
        renderTriviaModal(triviaCategory);
        triviaModal.hidden = false;
    }

    function closeTriviaModal() {
        triviaModal.hidden = true;
    }

    function restartTriviaTimer() {
        if (triviaInterval) clearInterval(triviaInterval);
        triviaInterval = setInterval(() => {
            if (!triviaPaused && triviaModal.hidden && currentTab === 'about') {
                renderTrivia(triviaIndex + 1, true);
            }
        }, 7000);
    }

    triviaCatButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const nextCat = btn.dataset.triviaCat;
            if (!nextCat || nextCat === triviaCategory) return;
            triviaCategory = nextCat;
            triviaIndex = 0;
            renderTrivia(0, true);
            restartTriviaTimer();
        });
    });

    triviaViewAllBtn.addEventListener('click', openTriviaModal);
    triviaModalClose.addEventListener('click', closeTriviaModal);
    triviaModal.addEventListener('click', (e) => {
        if (e.target === triviaModal) closeTriviaModal();
    });

    triviaModalTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const nextCat = tab.dataset.modalCat;
            if (nextCat && nextCat !== triviaModalCategory) {
                renderTriviaModal(nextCat);
            }
        });
    });

    triviaPrev.addEventListener('click', () => {
        renderTrivia(triviaIndex - 1, true);
        restartTriviaTimer();
    });

    triviaNext.addEventListener('click', () => {
        renderTrivia(triviaIndex + 1, true);
        restartTriviaTimer();
    });

    triviaBanner.addEventListener('mouseenter', () => { triviaPaused = true; });
    triviaBanner.addEventListener('mouseleave', () => { triviaPaused = false; });

    // --- 5. Efeitos Especiais do Tema Matrix (Chuva sutil + Glitch no nome) ---
    let matrixRaf = null;
    let glitchTimer = null;

    function startMatrixEffects() {
        if (!glitchTimer && heroName) {
            glitchTimer = setInterval(() => {
                if (htmlEl.getAttribute('data-theme') !== 'matrix') return;
                heroName.classList.add('is-glitching');
                setTimeout(() => heroName.classList.remove('is-glitching'), 380);
            }, 7500);
        }

        if (matrixRaf || !matrixCanvas) return;
        const ctx = matrixCanvas.getContext('2d');
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
        const fontSize = 15;
        let columns = 0;
        let drops = [];

        function resizeMatrix() {
            matrixCanvas.width = window.innerWidth;
            matrixCanvas.height = window.innerHeight;
            columns = Math.floor(matrixCanvas.width / (fontSize * 1.6));
            drops = Array.from({ length: columns }, () => Math.random() * -40);
        }

        resizeMatrix();
        window.addEventListener('resize', resizeMatrix);
        matrixCanvas._resizeHandler = resizeMatrix;

        let lastFrame = 0;
        function drawMatrix(timestamp) {
            if (htmlEl.getAttribute('data-theme') !== 'matrix') {
                matrixRaf = null;
                return;
            }

            if (timestamp - lastFrame > 45) {
                lastFrame = timestamp;
                ctx.fillStyle = 'rgba(3, 7, 4, 0.14)';
                ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

                ctx.fillStyle = '#00ff41';
                ctx.font = `${fontSize}px monospace`;

                for (let i = 0; i < drops.length; i++) {
                    const text = chars[Math.floor(Math.random() * chars.length)];
                    const x = i * (fontSize * 1.6);
                    const y = drops[i] * fontSize;
                    ctx.fillText(text, x, y);

                    if (y > matrixCanvas.height && Math.random() > 0.985) {
                        drops[i] = 0;
                    }
                    drops[i] += 0.65;
                }
            }

            matrixRaf = requestAnimationFrame(drawMatrix);
        }

        matrixRaf = requestAnimationFrame(drawMatrix);
    }

    function stopMatrixEffects() {
        if (glitchTimer) {
            clearInterval(glitchTimer);
            glitchTimer = null;
        }
        if (heroName) {
            heroName.classList.remove('is-glitching');
        }
        if (matrixRaf) {
            cancelAnimationFrame(matrixRaf);
            matrixRaf = null;
        }
        if (matrixCanvas && matrixCanvas._resizeHandler) {
            window.removeEventListener('resize', matrixCanvas._resizeHandler);
            delete matrixCanvas._resizeHandler;
        }
    }

    // --- 6. Temas, Desbloqueios e Reset ---
    function getThemeDisplayName(themeName) {
        if (themeName === 'default') return translations[currentLang].themeDefault;
        if (themeName === 'light') return translations[currentLang].themeLight;
        return themeLabels[themeName] || themeName;
    }

    function updateTerminalChrome(themeName = htmlEl.getAttribute('data-theme')) {
        if (!terminalTitle || !terminalPrompt) return;
        if (authStep === 'email') {
            terminalPrompt.textContent = 'Email:';
            return;
        }
        if (authStep === 'password') {
            terminalPrompt.textContent = 'Password:';
            return;
        }
        if (themeName === 'fallout') {
            terminalTitle.textContent = 'ROBCO INDUSTRIES (TM) TERMLINK';
            terminalPrompt.textContent = '>';
        } else {
            const user = isAdminSession ? 'root' : 'vixtormln';
            const symbol = isAdminSession ? '#' : '$';
            const path = window.TerminalFS ? window.TerminalFS.getDisplayPath() : '~';
            terminalTitle.textContent = `${user}@portfolio:${path}`;
            terminalPrompt.textContent = `${path}${symbol}`;
        }
    }

    function refreshLockedCards() {
        themeCards.forEach((card) => {
            const lockKey = card.dataset.lock;
            if (!lockKey) return;
            const isUnlocked = unlockedThemes.includes(lockKey);
            card.classList.toggle('locked', !isUnlocked);
        });
    }

    function unlockTheme(themeName, autoApply = false) {
        if (!unlockedThemes.includes(themeName)) {
            unlockedThemes.push(themeName);
            localStorage.setItem(UNLOCKED_KEY, JSON.stringify(unlockedThemes));
            refreshLockedCards();
            const label = getThemeDisplayName(themeName);
            showToast(`${translations[currentLang].unlockedPrefix} ${label}!`);
        }
        if (autoApply) {
            applyTheme(themeName);
        }
    }

    function clearMatrixChoiceState() {
        pendingMatrixChoice = false;
        if (matrixChoiceTimer) {
            clearTimeout(matrixChoiceTimer);
            matrixChoiceTimer = null;
        }
        if (matrixForceCloseTimer) {
            clearTimeout(matrixForceCloseTimer);
            matrixForceCloseTimer = null;
        }
        terminalWindow.classList.remove('is-matrix-choice');
    }

    function resetThemeProgress() {
        unlockedThemes = [];
        robcoGame = null;
        pendingThemeReset = false;
        clearMatrixChoiceState();
        localStorage.removeItem(UNLOCKED_KEY);
        refreshLockedCards();
        applyTheme('default');
        updateGhostPreview();
        showToast(translations[currentLang].resetThemesToast);
    }

    function applyTheme(themeName) {
        const targetCard = document.querySelector(`.swatch-card[data-theme-value="${themeName}"]`);
        if (!targetCard || (targetCard.dataset.lock && !unlockedThemes.includes(targetCard.dataset.lock))) {
            themeName = 'default';
        }

        htmlEl.setAttribute('data-theme', themeName);
        localStorage.setItem(THEME_KEY, themeName);
        updateTerminalChrome(themeName);

        themeCards.forEach((card) => {
            card.classList.toggle('active', card.dataset.themeValue === themeName);
        });

        if (themeName === 'matrix') {
            startMatrixEffects();
        } else {
            stopMatrixEffects();
        }
    }

    function getLockHint(lockKey) {
        const t = translations[currentLang];
        if (lockKey === 'fallout') return t.hintFallout;
        if (lockKey === 'github') return t.hintGithub;
        if (lockKey === 'linkedin') return t.hintLinkedin;
        if (lockKey === 'steam') return t.hintSteam;
        return t.hintMatrix;
    }

    themeCards.forEach((card) => {
        card.addEventListener('click', () => {
            const lockKey = card.dataset.lock;
            if (lockKey && !unlockedThemes.includes(lockKey)) {
                card.classList.remove('shake');
                void card.offsetWidth;
                card.classList.add('shake');
                card.addEventListener('animationend', () => {
                    card.classList.remove('shake');
                }, { once: true });
                showToast(getLockHint(lockKey));
                return;
            }
            applyTheme(card.dataset.themeValue);
        });
    });

    unlockTriggerButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const themeToUnlock = btn.dataset.unlockTheme;
            if (themeToUnlock) {
                unlockTheme(themeToUnlock, false);
            }
        });
    });

    // --- 7. Modal Central de Configurações ---
    function openSettings() {
        setMobileSidebar(false);
        themeCards.forEach((card) => card.classList.remove('shake'));
        settingsModal.hidden = false;
    }

    function closeSettings() {
        settingsModal.hidden = true;
    }

    settingsBtn.addEventListener('click', openSettings);
    settingsClose.addEventListener('click', closeSettings);
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) closeSettings();
    });

    // --- 8. Exibir / Ocultar Pet ---
    function applyPetVisibility(visible) {
        document.body.classList.toggle('pet-hidden', !visible);
        togglePetCheckbox.checked = visible;
        localStorage.setItem(PET_VISIBLE_KEY, String(visible));
    }

    togglePetCheckbox.addEventListener('change', () => {
        applyPetVisibility(togglePetCheckbox.checked);
    });

    // --- 9. Idioma PT-BR / EN ---
    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem(LANG_KEY, lang);
        htmlEl.lang = lang === 'pt' ? 'pt-BR' : 'en';
        langLabel.textContent = translations[lang].langName;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.dataset.i18n;
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        renderTrivia(triviaIndex, false);
        if (!triviaModal.hidden) {
            renderTriviaModal(triviaModalCategory);
        }
        updateGhostPreview();
    }

    langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
    });

    // --- 10. Escolha da Pílula Azul / Vermelha (Matrix) ---
    function resetTerminalOutput() {
        robcoGame = null;
        pendingThemeReset = false;
        authStep = null;
        pendingAuthEmail = '';
        terminalInput.type = 'text';
        clearMatrixChoiceState();
        terminalOutput.innerHTML = '';
        appendTerminalLine(translations[currentLang].termWelcome, 'muted');
        terminalInput.placeholder = 'help';
        updateTerminalChrome();
        updateGhostPreview();
    }

    function handleMatrixPillChoice(pill) {
        if (!pendingMatrixChoice) return;
        clearMatrixChoiceState();

        if (pill === 'blue') {
            applyTheme('matrix');
            resetTerminalOutput();
            closeTerminal();
            return;
        }

        // Pílula Vermelha: Glitch no terminal e na tela, depois volta para o tema padrão e fecha
        terminalWindow.classList.add('is-glitching');
        document.body.classList.add('redpill-glitch');
        if (heroName) heroName.classList.add('is-glitching');

        setTimeout(() => {
            terminalWindow.classList.remove('is-glitching');
            document.body.classList.remove('redpill-glitch');
            if (heroName) heroName.classList.remove('is-glitching');

            applyTheme('default');
            resetTerminalOutput();
            closeTerminal();
        }, 600);
    }

    function showMatrixPillPrompt() {
        const t = translations[currentLang];
        clearMatrixChoiceState();
        updateGhostPreview();
        terminalOutput.innerHTML = '';
        pendingMatrixChoice = true;
        terminalWindow.classList.add('is-matrix-choice');
        terminalInput.placeholder = `${t.matrixBlueBtn} / ${t.matrixRedBtn}`;

        const stage = document.createElement('div');
        stage.className = 'matrix-choice-stage';

        const promptText = document.createElement('div');
        promptText.className = 'matrix-choice-prompt';
        promptText.textContent = t.matrixPrompt;

        const row = document.createElement('div');
        row.className = 'matrix-pill-row';

        const blueBtn = document.createElement('button');
        blueBtn.type = 'button';
        blueBtn.className = 'pill-btn pill-blue';
        blueBtn.textContent = t.matrixBlueBtn;
        blueBtn.addEventListener('click', () => handleMatrixPillChoice('blue'));

        const redBtn = document.createElement('button');
        redBtn.type = 'button';
        redBtn.className = 'pill-btn pill-red';
        redBtn.textContent = t.matrixRedBtn;
        redBtn.addEventListener('click', () => handleMatrixPillChoice('red'));

        row.appendChild(blueBtn);
        row.appendChild(redBtn);
        stage.appendChild(promptText);
        stage.appendChild(row);
        terminalOutput.appendChild(stage);

        // Após 11s sem escolha: exibe citação de Matrix por 5,5s, limpa e fecha mantendo o tema
        matrixChoiceTimer = setTimeout(() => {
            if (!pendingMatrixChoice) return;
            row.remove();
            promptText.textContent = translations[currentLang].matrixTimeoutQuote;

            matrixForceCloseTimer = setTimeout(() => {
                applyTheme('matrix');
                resetTerminalOutput();
                closeTerminal();
            }, 5500);
        }, 11000);
    }

    // --- 11. Minigame ROBCO Industries (TM) Termlink ---
    function randomJunk(len) {
        let out = '';
        for (let i = 0; i < len; i++) {
            out += ROBCO_JUNK_CHARS[Math.floor(Math.random() * ROBCO_JUNK_CHARS.length)];
        }
        return out;
    }

    function getLikeness(guess, secret) {
        let matches = 0;
        for (let i = 0; i < secret.length; i++) {
            if (guess[i] === secret[i]) matches++;
        }
        return matches;
    }

    function updateRobcoAttemptsUI(session = robcoGame) {
        if (!session || !session.attemptsEl) return;
        const t = translations[currentLang];
        const blocks = '■ '.repeat(Math.max(0, session.attempts)).trim();
        session.attemptsEl.textContent = `${t.robcoAttempts} ${blocks}`;
    }

    function setRobcoFeedback(session, lines) {
        if (!session || !session.feedbackEl) return;
        session.feedbackEl.innerHTML = '';
        lines.forEach(({ text, variant = '' }) => {
            const div = document.createElement('div');
            div.className = `term-line ${variant}`.trim();
            div.textContent = text;
            session.feedbackEl.appendChild(div);
        });
    }

    function handleRobcoGuess(rawGuess, session = robcoGame) {
        if (!session || robcoGame !== session || session.locked || session.finished) return;
        const t = translations[currentLang];
        const word = rawGuess.toUpperCase();

        const wordSpan = session.wordElements.get(word);
        if (wordSpan) wordSpan.classList.add('used');

        if (word === session.secret) {
            session.finished = true;
            session.boardEl.classList.add('is-finished');
            setRobcoFeedback(session, [
                { text: `> ${word}` },
                { text: t.robcoAccepted, variant: 'accent' },
                { text: t.robcoPlayAgain, variant: 'muted' }
            ]);
            robcoGame = null;
            terminalInput.placeholder = 'help';
            updateGhostPreview();
            return;
        }

        const likeness = getLikeness(word, session.secret);
        session.attempts -= 1;
        updateRobcoAttemptsUI(session);

        if (session.attempts <= 0) {
            session.locked = true;
            session.boardEl.classList.add('is-finished');
            setRobcoFeedback(session, [
                { text: `> ${word}` },
                { text: t.robcoDenied, variant: 'muted' },
                { text: t.robcoLocked, variant: 'accent' }
            ]);
            setTimeout(() => {
                if (robcoGame === session && !terminalModal.hidden) {
                    startRobcoMinigame();
                } else if (robcoGame === session) {
                    robcoGame = null;
                    terminalInput.placeholder = 'help';
                    updateGhostPreview();
                }
            }, 1500);
            return;
        }

        setRobcoFeedback(session, [
            { text: `> ${word}` },
            { text: t.robcoDenied, variant: 'muted' },
            { text: `>${likeness}/${session.secret.length} correct.`, variant: 'accent' }
        ]);
    }

    function handleRobcoBracket(bracketEl, session = robcoGame) {
        if (!session || robcoGame !== session || session.locked || session.finished || bracketEl.classList.contains('used')) {
            return;
        }
        const t = translations[currentLang];
        bracketEl.classList.add('used');

        const remainingDuds = session.words.filter((w) => {
            if (w === session.secret) return false;
            const el = session.wordElements.get(w);
            return el && !el.classList.contains('used');
        });

        const shouldRemoveDud = remainingDuds.length > 0 && (session.attempts >= 4 || Math.random() < 0.7);

        if (shouldRemoveDud) {
            const dud = remainingDuds[Math.floor(Math.random() * remainingDuds.length)];
            const dudEl = session.wordElements.get(dud);
            if (dudEl) dudEl.classList.add('used');
            setRobcoFeedback(session, [
                { text: `> ${bracketEl.textContent}`, variant: 'muted' },
                { text: t.robcoDudRemoved, variant: 'accent' }
            ]);
        } else {
            session.attempts = session.attempts < 4 ? 4 : Math.min(5, session.attempts + 1);
            updateRobcoAttemptsUI(session);
            setRobcoFeedback(session, [
                { text: `> ${bracketEl.textContent}`, variant: 'muted' },
                { text: t.robcoReplenished, variant: 'accent' }
            ]);
        }
    }

    function startRobcoMinigame() {
        const t = translations[currentLang];
        terminalOutput.innerHTML = '';

        const shuffled = [...ROBCO_WORD_POOL].sort(() => Math.random() - 0.5);
        const words = shuffled.slice(0, 8);
        const secret = words[Math.floor(Math.random() * words.length)];

        appendTerminalLine('Welcome to ROBCO Industries (TM) Termlink', 'accent');
        appendTerminalLine(t.robcoPassReq, 'muted');

        const attemptsEl = document.createElement('div');
        attemptsEl.className = 'term-line accent';
        terminalOutput.appendChild(attemptsEl);

        const totalRows = 12;
        const rowIndices = Array.from({ length: totalRows }, (_, i) => i).sort(() => Math.random() - 0.5);
        const wordRows = new Map();
        words.forEach((w, idx) => wordRows.set(rowIndices[idx], w));

        const bracketRows = new Map();
        bracketRows.set(rowIndices[8], ROBCO_BRACKETS[Math.floor(Math.random() * ROBCO_BRACKETS.length)]);
        bracketRows.set(rowIndices[9], ROBCO_BRACKETS[Math.floor(Math.random() * ROBCO_BRACKETS.length)]);

        const board = document.createElement('div');
        board.className = 'robco-board';
        const baseAddr = 0xF9A0;
        const wordElements = new Map();

        const session = {
            words,
            secret,
            attempts: 4,
            locked: false,
            finished: false,
            boardEl: board,
            attemptsEl,
            feedbackEl: null,
            wordElements
        };

        for (let r = 0; r < totalRows; r++) {
            const rowEl = document.createElement('div');
            rowEl.className = 'robco-row';

            const addrEl = document.createElement('span');
            addrEl.className = 'robco-addr';
            addrEl.textContent = '0x' + (baseAddr + r * 12).toString(16).toUpperCase();

            const cellsEl = document.createElement('span');
            cellsEl.className = 'robco-cells';

            if (wordRows.has(r)) {
                const word = wordRows.get(r);
                const preLen = Math.floor(Math.random() * 5);
                const postLen = 12 - word.length - preLen;

                cellsEl.append(document.createTextNode(randomJunk(preLen)));
                const token = document.createElement('span');
                token.className = 'robco-token';
                token.textContent = word;
                token.addEventListener('click', () => handleRobcoGuess(word, session));
                wordElements.set(word, token);
                cellsEl.appendChild(token);
                cellsEl.appendChild(document.createTextNode(randomJunk(postLen)));
            } else if (bracketRows.has(r)) {
                const brk = bracketRows.get(r);
                const preLen = Math.floor(Math.random() * (12 - brk.length));
                const postLen = 12 - brk.length - preLen;

                cellsEl.append(document.createTextNode(randomJunk(preLen)));
                const token = document.createElement('span');
                token.className = 'robco-token';
                token.textContent = brk;
                token.addEventListener('click', () => handleRobcoBracket(token, session));
                cellsEl.appendChild(token);
                cellsEl.appendChild(document.createTextNode(randomJunk(postLen)));
            } else {
                cellsEl.textContent = randomJunk(12);
            }

            rowEl.appendChild(addrEl);
            rowEl.appendChild(cellsEl);
            board.appendChild(rowEl);
        }

        terminalOutput.appendChild(board);

        const feedbackEl = document.createElement('div');
        feedbackEl.className = 'robco-feedback';
        terminalOutput.appendChild(feedbackEl);
        session.feedbackEl = feedbackEl;

        robcoGame = session;
        updateRobcoAttemptsUI(session);
        setRobcoFeedback(session, [{ text: t.robcoHintLine, variant: 'muted' }]);
        terminalInput.placeholder = 'PASSWORD...';
        updateGhostPreview();
        terminalOutput.scrollTop = 0;
    }

    // --- 12. Terminal, Prévia Inline e Atalhos ---
    function openTerminal() {
        setMobileSidebar(false);
        closeSettings();
        closeTriviaModal();
        terminalModal.hidden = false;
        terminalInput.focus();
        updateGhostPreview();
    }

    function closeTerminal() {
        if (pendingMatrixChoice) return;
        terminalModal.hidden = true;
    }

    function appendTerminalLine(text, variant = '') {
        const line = document.createElement('div');
        line.className = `term-line ${variant}`.trim();
        line.textContent = text;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    function clearTerminalScreen() {
        if (pendingMatrixChoice) return;
        terminalOutput.innerHTML = '';
        terminalInput.focus();
    }

    function cancelTerminalAction() {
        if (pendingMatrixChoice) return;
        const t = translations[currentLang];
        const prefix = terminalPrompt ? terminalPrompt.textContent : '$';

        if (authStep) {
            const shown = authStep === 'password' ? '*'.repeat(terminalInput.value.length) : terminalInput.value;
            appendTerminalLine(`${prefix} ${shown}^C`, 'muted');
            terminalInput.value = '';
            authStep = null;
            pendingAuthEmail = '';
            terminalInput.type = 'text';
            terminalInput.placeholder = 'help';
            updateTerminalChrome();
            updateGhostPreview();
            terminalInput.focus();
            return;
        }

        appendTerminalLine(`${prefix} ${terminalInput.value}^C`, 'muted');
        terminalInput.value = '';
        updateGhostPreview();

        if (pendingThemeReset) {
            pendingThemeReset = false;
        } else if (robcoGame) {
            robcoGame.boardEl.classList.add('is-finished');
            robcoGame = null;
            terminalInput.placeholder = 'help';
            appendTerminalLine(t.robcoAborted, 'muted');
        }
        terminalInput.focus();
    }

    terminalBtn.addEventListener('click', openTerminal);
    terminalClose.addEventListener('click', closeTerminal);

    terminalModal.addEventListener('click', (e) => {
        if (e.target === terminalModal && !pendingMatrixChoice) {
            closeTerminal();
        }
    });

    // Clicar dentro da janela do terminal devolve o foco para a barra de digitação
    terminalWindow.addEventListener('click', (e) => {
        if (e.target.closest('button, .robco-token')) return;
        const selection = window.getSelection();
        if (selection && selection.toString().length > 0) return;
        terminalInput.focus();
    });

    terminalInput.addEventListener('input', updateGhostPreview);
    terminalInput.addEventListener('scroll', () => {
        ghostOverlay.scrollLeft = terminalInput.scrollLeft;
    });

    terminalInput.addEventListener('keydown', (e) => {
        // Tab: completa a sugestão ou mostra opções múltiplas uma vez
        if (e.key === 'Tab') {
            e.preventDefault();
            if (e.repeat || !window.TerminalFS || pendingMatrixChoice || pendingThemeReset || robcoGame || authStep) return;

            let listLine = null;
            const completed = window.TerminalFS.autocomplete(terminalInput.value, {
                lang: currentLang,
                unlockedThemes,
                isAdmin: isAdminSession,
                appendLine: (line) => {
                    listLine = line;
                }
            });

            if (typeof completed === 'string') {
                terminalInput.value = completed;
                updateGhostPreview();
            } else if (listLine) {
                const lastLine = terminalOutput.lastElementChild;
                if (!lastLine || lastLine.textContent !== listLine) {
                    appendTerminalLine(listLine, 'muted');
                }
            }
            return;
        }

        // Seta direita no final da linha: aceita a prévia fantasma
        if (e.key === 'ArrowRight' && currentGhostSuggestion) {
            const pos = terminalInput.selectionStart ?? terminalInput.value.length;
            if (pos === terminalInput.value.length) {
                e.preventDefault();
                terminalInput.value = currentGhostSuggestion;
                updateGhostPreview();
                return;
            }
        }

        // Setas cima/baixo: histórico de comandos
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            if (!window.TerminalFS || pendingMatrixChoice || pendingThemeReset || robcoGame || authStep) return;
            const entry = window.TerminalFS.navigateHistory(e.key === 'ArrowUp' ? 1 : -1);
            if (entry !== null) {
                e.preventDefault();
                terminalInput.value = entry;
                terminalInput.setSelectionRange(entry.length, entry.length);
                updateGhostPreview();
            }
            return;
        }

        // Atalhos de edição na barra de digitação
        if (e.ctrlKey && !e.metaKey && !e.altKey) {
            const key = e.key.toLowerCase();

            // Ctrl + A: início da linha
            if (key === 'a') {
                e.preventDefault();
                terminalInput.setSelectionRange(0, 0);
                return;
            }

            // Ctrl + E: fim da linha
            if (key === 'e') {
                e.preventDefault();
                const len = terminalInput.value.length;
                terminalInput.setSelectionRange(len, len);
                return;
            }

            // Ctrl + U: apaga do cursor até o início
            if (key === 'u') {
                e.preventDefault();
                const pos = terminalInput.selectionStart ?? terminalInput.value.length;
                terminalInput.value = terminalInput.value.slice(pos);
                terminalInput.setSelectionRange(0, 0);
                updateGhostPreview();
                return;
            }

            // Ctrl + K: apaga do cursor até o fim
            if (key === 'k') {
                e.preventDefault();
                const pos = terminalInput.selectionStart ?? terminalInput.value.length;
                terminalInput.value = terminalInput.value.slice(0, pos);
                terminalInput.setSelectionRange(pos, pos);
                updateGhostPreview();
                return;
            }

            // Ctrl + Backspace: apaga a palavra anterior ao cursor
            if (e.key === 'Backspace') {
                e.preventDefault();
                const pos = terminalInput.selectionStart ?? terminalInput.value.length;
                const before = terminalInput.value.slice(0, pos);
                const after = terminalInput.value.slice(pos);
                const updatedBefore = before.replace(/\S+\s*$/, '');
                terminalInput.value = updatedBefore + after;
                terminalInput.setSelectionRange(updatedBefore.length, updatedBefore.length);
                updateGhostPreview();
            }
        }
    });

    // Atalhos globais quando o terminal está aberto (mesmo sem foco no input)
    document.addEventListener('keydown', (e) => {
        if (!terminalModal.hidden) {
            if (e.key === 'Escape' && !pendingMatrixChoice) {
                const adminModal = document.getElementById('portfolio-admin-modal');
                if (adminModal) {
                    adminModal.remove();
                    return;
                }
                closeTerminal();
                return;
            }

            if (e.ctrlKey && !e.metaKey && !e.altKey) {
                const key = e.key.toLowerCase();
                if (key === 'l') {
                    e.preventDefault();
                    clearTerminalScreen();
                    return;
                }
                if (key === 'c') {
                    const selection = window.getSelection();
                    if (!selection || selection.toString().length === 0) {
                        e.preventDefault();
                        cancelTerminalAction();
                        return;
                    }
                }
            }

            // Se começar a digitar com o terminal aberto e o input desfocado, foca automaticamente
            if (
                document.activeElement !== terminalInput &&
                !document.getElementById('portfolio-admin-modal') &&
                !terminalInput.disabled &&
                e.key.length === 1 &&
                !e.ctrlKey &&
                !e.metaKey &&
                !e.altKey
            ) {
                terminalInput.focus();
            }
            return;
        }

        if (e.key === 'Escape') {
            const adminModal = document.getElementById('portfolio-admin-modal');
            if (adminModal) adminModal.remove();
            if (!settingsModal.hidden) closeSettings();
            if (!triviaModal.hidden) closeTriviaModal();
            setMobileSidebar(false);
        }
    });

    terminalForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const t = translations[currentLang];

        // 0. Fluxo interativo de login (não salva e-mail/senha no histórico)
        if (authStep === 'email') {
            const email = terminalInput.value.trim();
            if (!email) return;

            pendingAuthEmail = email;
            appendTerminalLine(`Email: ${pendingAuthEmail}`);
            authStep = 'password';
            terminalInput.value = '';
            terminalInput.type = 'password';
            terminalInput.placeholder = '••••••••';
            updateTerminalChrome();
            updateGhostPreview();
            return;
        }

        if (authStep === 'password') {
            const password = terminalInput.value;
            if (!password) return;

            const emailToUse = pendingAuthEmail;
            appendTerminalLine(`Password: ${'*'.repeat(password.length)}`);

            authStep = null;
            pendingAuthEmail = '';
            terminalInput.value = '';
            terminalInput.type = 'text';
            terminalInput.placeholder = 'help';
            updateTerminalChrome();
            updateGhostPreview();

            appendTerminalLine(t.authAuthenticating, 'muted');
            try {
                const user = await window.PortfolioAdmin.login(emailToUse, password);
                isAdminSession = true;
                updateTerminalChrome();
                appendTerminalLine(`${t.authSuccessPrefix} ${user.email}. ${t.authSuccessSuffix}`, 'accent');
            } catch (err) {
                appendTerminalLine(`${t.authFailedPrefix} ${err.message}`, 'muted');
            }
            return;
        }

        const raw = terminalInput.value.trim();
        if (!raw) return;

        const cmd = raw.toLowerCase().replace(/\s+/g, ' ');
        const prefix = terminalPrompt ? terminalPrompt.textContent : '$';

        // 1. Escolha pendente da Pílula Azul / Vermelha
        if (pendingMatrixChoice) {
            if (cmd === 'azul' || cmd === 'blue') {
                handleMatrixPillChoice('blue');
            } else if (cmd === 'vermelho' || cmd === 'red') {
                handleMatrixPillChoice('red');
            }
            terminalInput.value = '';
            updateGhostPreview();
            return;
        }

        // 2. Confirmação pendente do comando "debug themes"
        if (pendingThemeReset) {
            appendTerminalLine(`${prefix} ${raw}`);
            const yesAnswers = new Set(['s', 'sim', 'y', 'yes']);
            const noAnswers = new Set(['n', 'nao', 'não', 'no']);

            if (yesAnswers.has(cmd)) {
                resetThemeProgress();
                terminalOutput.innerHTML = '';
                terminalInput.placeholder = 'help';
                appendTerminalLine(t.termResetDone, 'accent');
            } else if (noAnswers.has(cmd)) {
                pendingThemeReset = false;
                appendTerminalLine(t.termResetCancelled, 'muted');
            } else {
                appendTerminalLine(t.termResetPromptInvalid, 'muted');
            }

            terminalInput.value = '';
            updateGhostPreview();
            return;
        }

        // 3. Minigame RobCo Termlink ativo
        if (robcoGame) {
            if (cmd === 'exit' || cmd === 'quit') {
                robcoGame.boardEl.classList.add('is-finished');
                robcoGame = null;
                terminalInput.placeholder = 'help';
                appendTerminalLine(t.robcoAborted, 'muted');
            } else if (cmd === 'default' || cmd === 'theme default') {
                robcoGame.boardEl.classList.add('is-finished');
                robcoGame = null;
                terminalInput.placeholder = 'help';
                applyTheme('default');
                appendTerminalLine(`${terminalPrompt.textContent} ${raw}`);
                appendTerminalLine(`${t.termThemeApplied} ${getThemeDisplayName('default')}.`, 'accent');
            } else if (cmd === 'debug themes') {
                robcoGame.boardEl.classList.add('is-finished');
                robcoGame = null;
                terminalInput.placeholder = 'help';
                pendingThemeReset = true;
                appendTerminalLine(`${prefix} ${raw}`);
                appendTerminalLine(t.termResetConfirm, 'accent');
            } else {
                handleRobcoGuess(raw, robcoGame);
            }
            terminalInput.value = '';
            updateGhostPreview();
            return;
        }

        // Registra no histórico da sessão
        if (window.TerminalFS) {
            window.TerminalFS.recordHistory(raw);
        }

        // 4. Encerrar e resetar o terminal (quit / exit)
        if (cmd === 'exit' || cmd === 'quit') {
            terminalInput.value = '';
            if (window.TerminalFS) window.TerminalFS.resetCwd();
            updateTerminalChrome();
            resetTerminalOutput();
            closeTerminal();
            return;
        }

        // 5. Comandos normais do Terminal
        appendTerminalLine(`${prefix} ${raw}`);

        if (cmd === 'login' || cmd === 'su') {
            if (isAdminSession) {
                appendTerminalLine(t.authAlreadyLogged, 'accent');
            } else {
                authStep = 'email';
                pendingAuthEmail = '';
                terminalInput.type = 'text';
                terminalInput.placeholder = 'admin@email.com';
                updateTerminalChrome();
            }
        } else if (cmd === 'admin') {
            const opened = window.PortfolioAdmin && (await window.PortfolioAdmin.openAdminPanel());
            if (!opened) {
                appendTerminalLine(t.adminDenied, 'muted');
            } else {
                appendTerminalLine(t.adminOpened, 'accent');
            }
        } else if (cmd === 'logout') {
            if (window.PortfolioAdmin) {
                await window.PortfolioAdmin.logout();
            }
            isAdminSession = false;
            updateTerminalChrome();
            appendTerminalLine(t.logoutDone, 'accent');
        } else if (cmd === 'ping') {
            appendTerminalLine('pong', 'accent');
        } else if (cmd === 'pong') {
            appendTerminalLine('ping', 'accent');
        } else if (cmd === 'secret') {
            appendTerminalLine(t.termSecret, 'accent');
        } else if (cmd === 'theme list') {
            appendTerminalLine(t.termThemeListHeader, 'accent');
            ALL_THEMES.forEach((themeKey) => {
                const isLocked = themeKey !== 'default' && themeKey !== 'light' && !unlockedThemes.includes(themeKey);
                const suffix = isLocked ? ` ${t.termThemeLockedTag}` : '';
                appendTerminalLine(`  ${themeKey}${suffix}`, isLocked ? 'muted' : '');
            });
        } else if (cmd === 'default' || cmd.startsWith('theme ')) {
            const target = cmd === 'default' ? 'default' : cmd.slice(6).trim();
            const validThemes = new Set(ALL_THEMES);

            if (!validThemes.has(target)) {
                appendTerminalLine(t.termThemeInvalid, 'muted');
            } else if (target !== 'default' && target !== 'light' && !unlockedThemes.includes(target)) {
                appendTerminalLine(getLockHint(target), 'muted');
            } else {
                applyTheme(target);
                appendTerminalLine(`${t.termThemeApplied} ${getThemeDisplayName(target)}.`, 'accent');
            }
        } else if (cmd === 'theme') {
            appendTerminalLine(t.termThemeInvalid, 'muted');
        } else if (falloutCommands.has(cmd)) {
            unlockTheme('fallout', true);
            startRobcoMinigame();
        } else if (cmd === 'hack' || cmd === 'termlink') {
            if (unlockedThemes.includes('fallout')) {
                startRobcoMinigame();
            } else {
                appendTerminalLine(t.hintFallout, 'muted');
            }
        } else if (cmd === 'matrix') {
            unlockTheme('matrix', true);
            showMatrixPillPrompt();
        } else if (cmd === 'debug list') {
            appendTerminalLine(t.termDebugListHeader, 'accent');
            appendTerminalLine('  debug themes', 'muted');
        } else if (cmd === 'debug themes') {
            pendingThemeReset = true;
            appendTerminalLine(t.termResetConfirm, 'accent');
        } else if (cmd === 'debug' || cmd.startsWith('debug ')) {
            appendTerminalLine(t.termDebugInvalid, 'muted');
        } else if (cmd === 'clear') {
            terminalOutput.innerHTML = '';
        } else if (window.TerminalFS && window.TerminalFS.exec(raw, {
            lang: currentLang,
            appendLine: appendTerminalLine,
            outputEl: terminalOutput,
            unlockedThemes,
            isAdmin: isAdminSession,
            updateChrome: () => updateTerminalChrome()
        })) {
            // Tratado pelo módulo terminal-fs.js
        } else if (cmd === 'help') {
            const helpKey = unlockedThemes.includes('fallout') ? 'termHelpFallout' : 'termHelp';
            appendTerminalLine(t[helpKey], 'muted');
        } else {
            appendTerminalLine(t.termUnknown, 'muted');
        }

        terminalInput.value = '';
        updateGhostPreview();
    });

    window.addEventListener('portfolio:auth-changed', (e) => {
        isAdminSession = Boolean(e.detail?.authenticated);
        updateTerminalChrome();
        updateGhostPreview();
    });

    // Ponte de sincronização remota (Supabase -> UI)
    window.PortfolioUI = {
        getDefaultTrivia() {
            return JSON.parse(JSON.stringify(defaultTriviaItems));
        },
        applyRemoteState(data) {
            if (!data) return;

            if (data.location_country_pt) {
                translations.pt.locationCountry = data.location_country_pt;
            }
            if (data.location_country_en) {
                translations.en.locationCountry = data.location_country_en;
            }
            if (data.location_region) {
                translations.pt.locationRegion = data.location_region;
                translations.en.locationRegion = data.location_region;
            }

            const countryEl = document.getElementById('location-country');
            const regionEl = document.getElementById('location-region');
            if (countryEl) countryEl.textContent = translations[currentLang].locationCountry;
            if (regionEl) regionEl.textContent = translations[currentLang].locationRegion;

            if (data.trivia_items && typeof data.trivia_items === 'object') {
                ['pt', 'en'].forEach((lang) => {
                    ['me', 'site'].forEach((cat) => {
                        if (Array.isArray(data.trivia_items?.[lang]?.[cat])) {
                            triviaItems[lang][cat] = data.trivia_items[lang][cat].map((item) => ({
                                tag: String(item.tag || ''),
                                text: String(item.text || '')
                            }));
                        }
                    });
                });

                renderTrivia(0, false);
                if (!triviaModal.hidden) {
                    renderTriviaModal(triviaModalCategory);
                }
            }
        }
    };

    // Inicialização
    const savedSidebarCollapsed = localStorage.getItem(SIDEBAR_KEY) === 'true';
    const savedTheme = localStorage.getItem(THEME_KEY) || 'default';
    const savedPetVisible = localStorage.getItem(PET_VISIBLE_KEY) !== 'false';

    applySidebarState(savedSidebarCollapsed);
    refreshLockedCards();
    applyTheme(savedTheme);
    applyLanguage(currentLang);
    applyPetVisibility(savedPetVisible);
    updatePageNavState();
    requestAnimationFrame(() => updateNavIndicator(currentTab));
    window.addEventListener('resize', () => updateNavIndicator(currentTab));
    updateRioClock();
    setInterval(updateRioClock, 15000);
    restartTriviaTimer();

    if (window.PortfolioAdmin) {
        window.PortfolioAdmin.isAuthenticated().then((authenticated) => {
            isAdminSession = authenticated;
            updateTerminalChrome();
        });
    }
})();