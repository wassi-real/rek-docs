document.addEventListener('DOMContentLoaded', () => {
    highlightCode();
    markActiveNav();
    setupMobileMenu();
});

function setupMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('overlay');

    if (!toggle || !sidebar) return;

    function closeMenu() {
        sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    }

    function toggleMenu() {
        sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('active');
    }

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Close when clicking overlay
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Close when clicking a link (on mobile)
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 900) {
                closeMenu();
            }
        });
    });

    // Close when clicking outside (fallback)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 900 && 
            sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            e.target !== toggle) {
            closeMenu();
        }
    });
}

function markActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
}

function highlightCode() {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach(block => {
        const text = block.textContent;
        block.innerHTML = syntaxHighlight(text);
    });
}

function syntaxHighlight(code) {
    code = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const strings = [];
    code = code.replace(/(".*?")/g, (match) => {
        strings.push(`<span class="str">${match}</span>`);
        return `__STR${strings.length - 1}__`;
    });

    const comments = [];
    code = code.replace(/(\/\/.*)/g, (match) => {
        comments.push(`<span class="com">${match}</span>`);
        return `__COM${comments.length - 1}__`;
    });

    const keywords = [
        'let', 'const', 'fn', 'return', 'if', 'else', 'elif', 
        'for', 'in', 'while', 'class', 'new', 'this', 'import', 
        'null', 'true', 'false', 'super'
    ];
    
    const kwRegex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'g');
    code = code.replace(kwRegex, '<span class="kw">$1</span>');

    code = code.replace(/\b([a-zA-Z_]\w*)(?=\()/g, (match) => {
        if (keywords.includes(match)) return match;
        return `<span class="fn">${match}</span>`;
    });

    code = code.replace(/\b(\d+(\.\d+)?)\b/g, '<span class="num">$1</span>');

    code = code.replace(/__COM(\d+)__/g, (_, i) => comments[i]);
    code = code.replace(/__STR(\d+)__/g, (_, i) => strings[i]);

    return code;
}
