/**
 * Rolagem Suave (Smooth Scroll)
 * Para links internos que começam com # (âncoras)
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Compensa a altura do menu fixo (80px)
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Efeito de Rolagem da Navbar
 * Adiciona um fundo escuro/desfocado quando o usuário rola a página para baixo.
 */
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled'); // Adiciona classe para estilo "vidro"
        } else {
            navbar.classList.remove('scrolled'); // Remove classe para voltar a ser transparente
        }
    });
}
