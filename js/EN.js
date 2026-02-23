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
        'service_2_title': 'Monitoramento 24h',
        'service_2_desc': 'Central de monitoramento 24 horas, para melhor atendimento ao cliente.',
        'service_3_title': 'Facilities',
        'service_3_desc': 'Gestão de serviços de limpeza, manutenção e conservação para ambientes corporativos e residenciais.',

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
        'contact_direct_msg': 'Para orçamentos e dúvidas, por favor entre em contato diretamente pelo nosso WhatsApp ou E-mail.',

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
        'contact_direct_msg': 'For quotes and inquiries, please contact us directly via WhatsApp or Email.',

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
