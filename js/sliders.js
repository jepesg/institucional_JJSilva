/**
 * Inicialização do Swiper (Carrossel de Clientes)
 * Configura as opções do carrossel se a biblioteca estiver carregada.
 */
if (typeof Swiper !== 'undefined') {
    var swiper = new Swiper('.clientSwiper', {
        slidesPerView: 1, // Padrão: 1 slide por vez (mobile)
        spaceBetween: 20,
        loop: true, // Rolagem infinita
        autoplay: {
            delay: 3000, // Troca a cada 3 segundos
            disableOnInteraction: false,
        },
        // Pontos de quebra para responsividade
        breakpoints: {
            640: {
                slidesPerView: 2, // Tablets pequenos
            },
            768: {
                slidesPerView: 3, // Tablets/Laptops
            },
            1024: {
                slidesPerView: 4, // Desktops
            },
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });
}
