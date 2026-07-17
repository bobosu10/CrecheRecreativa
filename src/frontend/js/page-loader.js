// Tela de loading com a logo da Creche Recreativa piscando enquanto a
// próxima página carrega.
(function () {
    const MIN_DISPLAY = 350; // tempo mínimo (ms) que o loading fica visível
    const NAV_DELAY = 250;   // tempo (ms) exibido antes de sair da página atual
    const loader = document.getElementById('page-loader');
    const shownAt = Date.now();

    function hideLoader() {
        const elapsed = Date.now() - shownAt;
        const wait = Math.max(MIN_DISPLAY - elapsed, 0);
        setTimeout(function () {
            if (loader) loader.classList.add('loader-hidden');
        }, wait);
    }

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
    }

    // Ao clicar num link para outra página (.html), mostra o loading
    // antes de navegar.
    document.addEventListener('click', function (event) {
        const link = event.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href) return;

        // Ignora links que abrem em nova aba/janela (ex: WhatsApp, redes sociais, mapas)
        if (link.target && link.target !== '_self') return;

        const path = href.split('#')[0];
        if (!path.endsWith('.html')) return; // não é navegação entre páginas

        event.preventDefault();
        if (loader) loader.classList.remove('loader-hidden');

        setTimeout(function () {
            window.location.href = href;
        }, NAV_DELAY);
    });

    // Garante que o loading some ao voltar pelo histórico do navegador (bfcache)
    window.addEventListener('pageshow', function (event) {
        if (event.persisted && loader) {
            loader.classList.add('loader-hidden');
        }
    });
})();