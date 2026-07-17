// Lightbox: ao clicar numa imagem com a classe "zoomable-img",
// ela ganha destaque em tela cheia (aumenta de tamanho e escurece o fundo).
(function () {
    const overlay = document.getElementById('lightbox-overlay');
    if (!overlay) return;

    const overlayImg = document.getElementById('lightbox-image');
    const closeBtn = document.getElementById('lightbox-close');

    function openLightbox(imgEl) {
        overlayImg.src = imgEl.currentSrc || imgEl.src;
        overlayImg.alt = imgEl.alt || '';
        overlay.classList.add('lightbox-visible');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('lightbox-visible');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.zoomable-img').forEach(function (img) {
        img.addEventListener('click', function () {
            openLightbox(img);
        });
    });

    overlay.addEventListener('click', function (event) {
        if (event.target === overlay || event.target === overlayImg) {
            closeLightbox();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeLightbox();
    });
})();