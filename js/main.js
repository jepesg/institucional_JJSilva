/**
 * Dicionário de Traduções
 * Contém os textos em Português (pt) e Inglês (en) para todo o site.
 * As chaves (ex: 'nav_home') são usadas no HTML com o atributo data-i18n.
 */
const translations = {
    'pt': {
        // Navegação
        'nav_home': 'Início',
        'nav_services': 'Serviços',
        'nav_about': 'Sobre',
        'nav_clients': 'Clientes',
        'nav_contact': 'Contato',

        // Seção Hero (Principal)
        'hero_badge': 'Excelência em Segurança',
        'hero_title': 'Proteção Inteligente para seu Patrimônio',
        'hero_subtitle': 'Soluções de segurança privada de alto padrão para empresas e residências.',

        // Botões Hero
        'btn_quote': 'Fazer Orçamento',
        'btn_services': 'Conheça os Serviços',

        // Seção Serviços
        'services_title': 'Nossas Soluções',
        'services_subtitle': 'Tecnologia e profissionais qualificados para sua tranquilidade',
        'service_1_title': 'Segurança Patrimonial',
        'service_1_desc': 'Proteção 24/7 com equipe tática treinada para prevenção e ação imediata em situações de risco.',
        'service_2_title': 'Monitoramento AI',
        'service_2_desc': 'Central de monitoramento inteligente com análise de vídeo em tempo real para detecção de intrusos.',
        'service_3_title': 'Facilities',
        'service_3_desc': 'Gestão de serviços de limpeza, manutenção e conservação para ambientes corporativos.',

        // Seção Sobre
        'about_title': 'Líderes em Segurança Privada',
        'about_desc': 'Com mais de uma década de atuação, a JJ&Silva redefine os padrões de segurança. Nossa metodologia une inteligência estratégica e tecnologia de ponta para entregar resultados superiores.',
        'stat_clients': 'Clientes Protegidos',
        'stat_satisfaction': 'Satisfação',
        'stat_support': 'Suporte',

        // Seção Clientes
        'clients_title': 'Quem Confia em Nós',

        // Seção Contato
        'contact_title': 'Entre em Contato',
        'contact_subtitle': 'Estamos prontos para analisar suas necessidades e propor a melhor solução de segurança.',

        // Formulário
        'form_name_placeholder': 'Seu Nome',
        'form_email_placeholder': 'Seu E-mail',
        'form_phone_placeholder': 'Telefone',
        'form_msg_placeholder': 'Como podemos ajudar?',
        'form_btn_send': 'Enviar Mensagem',

        // Rodapé
        'footer_tagline': 'Segurança Patrimonial',
        'footer_rights': 'Todos os direitos reservados.'
    },
    'en': {
        // Navigation
        'nav_home': 'Home',
        'nav_services': 'Services',
        'nav_about': 'About',
        'nav_clients': 'Clients',
        'nav_contact': 'Contact',

        // Hero Section
        'hero_badge': 'Security Excellence',
        'hero_title': 'Smart Protection for Your Assets',
        'hero_subtitle': 'High-standard private security solutions for businesses and residences.',

        // Hero Buttons
        'btn_quote': 'Get a Quote',
        'btn_services': 'Our Services',

        // Services Section
        'services_title': 'Our Solutions',
        'services_subtitle': 'Technology and qualified professionals for your peace of mind',
        'service_1_title': 'Asset Security',
        'service_1_desc': '24/7 protection with a tactical team trained for prevention and immediate action in risk situations.',
        'service_2_title': 'AI Monitoring',
        'service_2_desc': 'Smart monitoring center with real-time video analysis for intruder detection.',
        'service_3_title': 'Facilities',
        'service_3_desc': 'Management of cleaning, maintenance, and conservation services for corporate environments.',

        // About Section
        'about_title': 'Leaders in Private Security',
        'about_desc': 'With over a decade of activity, JJ&Silva redefines security standards. Our methodology combines strategic intelligence and cutting-edge technology to deliver superior results.',
        'stat_clients': 'Protected Clients',
        'stat_satisfaction': 'Satisfaction',
        'stat_support': 'Support',

        // Clients Section
        'clients_title': 'Trusted By',

        // Contact Section
        'contact_title': 'Get in Touch',
        'contact_subtitle': 'We are ready to analyze your needs and propose the best security solution.',

        // Form
        'form_name_placeholder': 'Your Name',
        'form_email_placeholder': 'Your Email',
        'form_phone_placeholder': 'Phone',
        'form_msg_placeholder': 'How can we help?',
        'form_btn_send': 'Send Message',

        // Footer
        'footer_tagline': 'Asset Security',
        'footer_rights': 'All rights reserved.'
    }
};

/**
 * Lógica de Internacionalização (I18N)
 * Atualiza o texto da página com base no idioma selecionado.
 * @param {string} lang - O código do idioma ('pt' ou 'en')
 */
function updateLanguage(lang) {
    // Atualiza o estado visual do botão (adiciona classe 'active' ao botão selecionado)
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.id === `lang-${lang}`) {
            btn.classList.add('active');
        }
    });

    // Atualiza o conteúdo de texto dos elementos com atributo data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Atualiza os placeholders dos inputs (campos de formulário)
    document.querySelectorAll('[data-placeholder-i18n]').forEach(element => {
        const key = element.getAttribute('data-placeholder-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });

    // Salva a preferência do usuário no localStorage do navegador
    localStorage.setItem('preferredLang', lang);
}

// Ouvintes de evento para os botões de idioma
document.getElementById('lang-pt').addEventListener('click', () => updateLanguage('pt'));
document.getElementById('lang-en').addEventListener('click', () => updateLanguage('en'));

// Inicialização do Idioma: carrega o salvo ou usa 'pt' como padrão
const savedLang = localStorage.getItem('preferredLang') || 'pt';
updateLanguage(savedLang);


/**
 * Menu Mobile
 * Controla a abertura e fechamento do menu em dispositivos móveis.
 */
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Alterna o ícone entre 'barras' (menu) e 'X' (fechar)
    const icon = menuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Fecha o menu mobile automaticamente ao clicar em um link
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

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
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled'); // Adiciona classe para estilo "vidro"
    } else {
        navbar.classList.remove('scrolled'); // Remove classe para voltar a ser transparente
    }
});

/**
 * Formulário de Contato
 * Gerencia o envio simulado do formulário.
 */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio real do formulário (recarregamento da página)

        // Simulação de envio com feedback visual
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = 'Enviando...'; // Feedback de carregamento
        btn.disabled = true;

        setTimeout(() => {
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset(); // Limpa os campos
            btn.innerText = originalText; // Restaura o texto do botão
            btn.disabled = false;
        }, 1500);
    });
}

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
