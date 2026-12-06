(() => {
  const WHATSAPP_NUMBER = '5511943489008';
  const LANG_STORAGE_KEY = 'lehouse_lang';

  // ===== DICIONÁRIO BILÍNGUE (PT / EN) =====
  const TRANSLATIONS = {
    pt: {
      metaTitle: 'Le House Hostel SP | A 900m de Congonhas — Do seu jeito, no seu tempo',
      skip: 'Pular para o conteúdo',
      'topbar.address': '<strong class="font-semibold">Rua Visconde de Ourém, 200</strong> — 900m de Congonhas (CGH)',
      'nav.about': 'Quem Somos',
      'nav.spaces': 'Estrutura',
      'nav.services': 'Serviços',
      'nav.location': 'Localização',
      'nav.contact': 'Contato',
      'nav.book': 'Reserva Direta',
      'cta.bookWhatsapp': 'Reservar Direto no WhatsApp',

      'hero.badgeCgh': '900m de Congonhas (CGH)',
      'hero.badgeMetro': '200m da futura Estação Washington Luís',
      'hero.title': 'Sua casa em São Paulo,<br /><span class="text-gradient">do seu jeito,</span> no seu tempo.',
      'hero.desc': 'A poucos minutos a pé do <strong class="text-ink">Aeroporto de Congonhas</strong>, na <strong class="text-ink">Rua Visconde de Ourém, 200</strong>. Quartos privativos e compartilhados com roupa de cama inclusa, <strong class="text-ink">Day Use</strong>, <strong class="text-ink">Guarda-Malas</strong> e atendimento direto pelo WhatsApp com a <strong class="text-tealdark">Melhor Tarifa Direta</strong>.',
      'hero.ctaPrimary': 'Reservar Direto no WhatsApp',
      'hero.ctaSecondary': 'Day Use & Guarda-Malas',
      'hero.chip1Label': 'Aeroporto CGH',
      'hero.chip2Label': 'Linha 17-Ouro',
      'hero.floatBadge': 'Reserva Direta',

      'about.sinceLabel': 'Desde',
      'about.sinceValue': 'Fev / 2025',
      'about.checkinLabel': 'Check-in Flexível',
      'about.eyebrow': 'Quem Somos',
      'about.title': 'Acolhimento real desde fevereiro de 2025',
      'about.p1': 'O <strong class="text-ink">Le House Hostel SP</strong> nasceu em <strong class="text-ink">fevereiro de 2025</strong> com uma proposta simples e genuína: oferecer um espaço limpo, seguro e acolhedor no <strong class="text-ink">Jardim Aeroporto</strong> para quem chega ou parte pelo Aeroporto de Congonhas, viaja a trabalho, participa de eventos em São Paulo ou precisa de uma pausa confortável entre voos.',
      'about.p2': 'Sob o lema <strong class="text-tealdark">“Do seu jeito, no seu tempo”</strong>, recebemos hóspedes do Brasil e do mundo em quartos privativos e compartilhados, sempre com atendimento humano, flexibilidade e a liberdade de se sentir em casa — seja por algumas horas no Day Use ou em uma estadia completa.',
      'about.b1': '900m do Aeroporto de Congonhas',
      'about.b2': '200m da Estação Washington Luís',
      'about.b3': 'Ambiente familiar e pet-friendly',
      'about.b4': 'Atendimento direto no WhatsApp',
      'about.igCta': 'Siga no Instagram',
      'about.spacesCta': 'Ver fotos dos espaços',

      'spaces.eyebrow': 'Estrutura Real',
      'spaces.title': 'Conheça cada ambiente do hostel',
      'spaces.desc': 'Fotos reais dos nossos espaços: sala de estar, quartos compartilhados com triliches, quarto privativo, recepção, área externa e cozinha. Clique em qualquer foto para ampliar.',
      'spaces.c1Title': 'Sala de Estar',
      'spaces.c1Sub': 'Sofá confortável, TV e área de descanso',
      'spaces.c1Lightbox': 'Sala de Estar — Ambiente amplo e iluminado com sofá, TV e ventilação natural.',
      'spaces.c2Title': 'Quartos com Triliches',
      'spaces.c2Sub': 'Roupa de cama inclusa e armários com chave',
      'spaces.c2Lightbox': 'Quartos Compartilhados com Triliches — Camas de madeira com roupa de cama inclusa, mantas e armários individuais.',
      'spaces.c3Title': 'Quarto Privativo',
      'spaces.c3Sub': 'Privacidade, TV e enxoval pronto para descanso',
      'spaces.c3Lightbox': 'Quarto Privativo de Casal — Conforto, privacidade, iluminação aconchegante e enxoval completo.',
      'spaces.c4Title': 'Recepção & Guarda-Malas',
      'spaces.c4Sub': 'Atendimento próximo e bagagens seguras',
      'spaces.c4Lightbox': 'Recepção & Guarda-Malas — Atendimento acolhedor, mapa dos viajantes e ponto seguro para bagagens.',
      'spaces.c5Title': 'Área Externa',
      'spaces.c5Sub': 'Espaço ao ar livre para relaxar',
      'spaces.c5Lightbox': 'Área Externa — Cantinho acolhedor com banco de madeira, iluminação charmosa e ar fresco.',
      'spaces.c6Title': 'Cozinha',
      'spaces.c6Sub': 'Praticidade para preparar suas refeições',
      'spaces.c6Lightbox': 'Cozinha — Espaço limpo e organizado com mesa e utensílios para suas refeições.',
      'spaces.c7Title': 'Mais conforto no compartilhado',
      'spaces.c7Sub': 'Lençóis e mantas sempre higienizados',
      'spaces.c7Lightbox': 'Detalhe dos Quartos Compartilhados — Estrutura de madeira firme, lençóis limpos e mantas macias.',
      'spaces.c8Title': 'Privativo equipado com TV',
      'spaces.c8Sub': 'Ideal para descanso pré ou pós-voo',
      'spaces.c8Lightbox': 'Quarto Privativo com TV — Televisão, ventilador, toalhas e kit de boas-vindas.',

      'services.eyebrow': 'Diferenciais & Comodidades',
      'services.title': 'Pensado para quem viaja de verdade',
      'services.desc': 'Serviços sob medida para quem está em conexão em Congonhas, passando o dia em São Paulo ou buscando uma estadia prática sem surpresas.',
      'services.s1Badge': 'Estadia por horas',
      'services.s1Title': 'Day Use',
      'services.s1Desc': 'Precisa descansar, tomar um banho ou trabalhar entre voos? Reserve por horas sem pagar uma diária inteira.',
      'services.s1Cta': 'Consultar Day Use no WhatsApp',
      'services.s2Badge': 'Seguro & Prático',
      'services.s2Title': 'Guarda-Malas',
      'services.s2Desc': 'Deixe sua bagagem em segurança a 900m de Congonhas e aproveite São Paulo leve, antes do check-in ou após o check-out.',
      'services.s2Cta': 'Consultar Guarda-Malas no WhatsApp',
      'services.s3Title': 'Roupa de Cama Inclusa',
      'services.s3Desc': 'Lençóis limpos, travesseiro e manta já inclusos na sua reserva — sem surpresas nem cobranças extras na chegada.',
      'services.s4Title': 'Crianças e Pets Bem-Vindos',
      'services.s4Desc': 'Ambiente acolhedor que recebe famílias com crianças e seus animais de estimação com todo carinho.',
      'services.s5Title': 'Desconto em Estacionamento',
      'services.s5Desc': 'Viajando de carro? Oferecemos condição especial com desconto em estacionamento parceiro bem próximo ao hostel.',
      'services.s6Title': 'Check-in Flexível',
      'services.s6Desc': 'Horário padrão às 13:00 e check-out às 12:00, com flexibilidade combinada pelo WhatsApp para encaixar no seu voo.',
      'services.e1': 'Wi-Fi gratuito',
      'services.e2': 'Cozinha equipada',
      'services.e3': 'Sala de estar com TV',
      'services.e4': 'Ar-condicionado / Ventilação',
      'services.e5': 'Café da manhã opcional',
      'services.quickAsk': 'Tirar dúvida rápida →',

      'direct.badge': 'Vantagem Exclusiva • Direto no WhatsApp',
      'direct.title': 'Reserve direto com o hostel e garanta a Melhor Tarifa Direta',
      'direct.desc': 'Fale direto com a nossa recepção pelo WhatsApp para garantir a melhor condição, confirmar disponibilidade na hora e combinar <strong class="text-white">Check-in Flexível</strong>, <strong class="text-white">Day Use</strong> ou <strong class="text-white">Guarda-Malas</strong> no mesmo atendimento.',
      'direct.b1Title': 'Melhor Tarifa Direta',
      'direct.b1Sub': 'Condição exclusiva falando direto conosco',
      'direct.b2Title': 'Resposta rápida',
      'direct.b2Sub': 'Atendimento humano e confirmação imediata',
      'direct.b3Title': 'Tudo no mesmo lugar',
      'direct.b3Sub': 'Diária, Day Use ou Guarda-Malas',
      'direct.ctaSecondary': 'Consultar Day Use & Guarda-Malas',
      'direct.phoneNote': 'Atendimento direto • (11) 94348-9008',

      'location.eyebrow': 'Localização Estratégica',
      'location.title': 'No coração do Jardim Aeroporto',
      'location.cghLabel': 'Aeroporto de Congonhas',
      'location.cghDist': 'A 900 metros',
      'location.cghHint': 'Acesso rápido a pé ou de carro',
      'location.metroLabel': 'Futura Estação Washington Luís',
      'location.metroDist': 'A 200 metros',
      'location.metroHint': 'Linha 17-Ouro do Metrô',
      'location.plusCode': 'Código Plus Code: <strong class="text-ink font-semibold">989M+98</strong>, Jardim Aeroporto, São Paulo - SP',
      'location.mapsCta': 'Como chegar no Maps',
      'location.plusCta': 'Abrir código 989M+98',
      'location.overlayDesc': 'A 900m de Congonhas (CGH) e 200m da futura Estação Washington Luís (Linha 17-Ouro).',

      'contact.eyebrow': 'Contato Direto',
      'contact.title': 'Fale com a gente',
      'contact.desc': 'Prefere atendimento imediato? Chame no WhatsApp para Reserva Direta, Day Use ou Guarda-Malas — ou preencha o formulário ao lado.',
      'contact.waLabel': 'WhatsApp (Reserva Direta)',
      'contact.igLabel': 'Instagram Oficial',
      'contact.phoneLabel': 'Telefone',
      'contact.addrLabel': 'Endereço',
      'contact.note': '<strong class="text-ink">Check-in Flexível (padrão 13:00)</strong> • <strong class="text-ink">Check-out 12:00.</strong> Informe suas datas, horário do voo ou interesse em Day Use / Guarda-Malas para agilizar o atendimento.',

      'form.title': 'Solicitar orçamento no WhatsApp',
      'form.subtitle': 'Preencha os campos — abriremos o WhatsApp com a mensagem pronta para envio.',
      'form.nameLabel': 'Nome *',
      'form.namePh': 'Seu nome',
      'form.phoneLabel': 'WhatsApp / Telefone *',
      'form.phonePh': '(11) 90000-0000',
      'form.emailLabel': 'E-mail',
      'form.emailPh': 'voce@email.com',
      'form.serviceLabel': 'Serviço de interesse *',
      'form.opt1': 'Reserva Direta',
      'form.opt2': 'Day Use (Estadia por Horas)',
      'form.opt3': 'Guarda-Malas',
      'form.opt4': 'Quarto Privativo',
      'form.opt5': 'Quarto Compartilhado',
      'form.opt6': 'Outras Informações',
      'form.msgLabel': 'Mensagem (datas, horário, nº de pessoas) *',
      'form.msgPh': 'Ex.: Olá! Chego em Congonhas dia 15 às 10h, somos 2 pessoas...',
      'form.submit': 'Enviar pelo WhatsApp',
      'form.helper': 'Ao enviar, o WhatsApp será aberto com sua mensagem pronta — basta clicar em enviar.',

      'footer.dist': '900m de Congonhas (CGH) • 200m da futura Estação Washington Luís',
      'footer.navHeading': 'Navegação',
      'footer.home': 'Início',
      'footer.services': 'Serviços & Diferenciais',
      'footer.supportHeading': 'Atendimento Direto',
      'footer.checkin': 'Check-in: <strong class="text-white">13:00 (flexível sob consulta)</strong>',
      'footer.servicesList': 'Serviços: <strong class="text-white">Hospedagem, Day Use & Guarda-Malas</strong>',
      'footer.dayuseCta': 'Consultar Day Use / Guarda-Malas',
      'footer.since': 'Desde fevereiro de 2025.',

      errors: {
        name: 'Informe seu nome.',
        phone: 'Informe um telefone/WhatsApp válido.',
        email: 'Informe um e-mail válido.',
        subject: 'Escolha um serviço.',
        message: 'Escreva uma breve mensagem com datas ou sua dúvida.',
        review: 'Revise os campos destacados antes de enviar.',
        opening: 'Abrindo o WhatsApp com sua mensagem pronta...'
      },
      waMessages: {
        reserve: 'Olá! Vi o site do Le House Hostel SP e gostaria de fazer uma Reserva Direta. Pode me passar disponibilidade e a melhor tarifa direta?',
        dayuse: 'Olá! Vi o site do Le House Hostel SP e gostaria de consultar disponibilidade e valores de Day Use.',
        luggage: 'Olá! Vi o site do Le House Hostel SP e gostaria de consultar o serviço de Guarda-Malas.',
        dayuse_luggage: 'Olá! Vi o site do Le House Hostel SP e gostaria de consultar valores de Day Use e Guarda-Malas.',
        amenities: 'Olá! Vi o site do Le House Hostel SP e gostaria de tirar uma dúvida rápida sobre as comodidades.'
      }
    },

    en: {
      metaTitle: 'Le House Hostel SP | 900m from Congonhas Airport (CGH)',
      skip: 'Skip to content',
      'topbar.address': '<strong class="font-semibold">Rua Visconde de Ourém, 200</strong> — 900m from Congonhas Airport (CGH)',
      'nav.about': 'About Us',
      'nav.spaces': 'Spaces',
      'nav.services': 'Services',
      'nav.location': 'Location',
      'nav.contact': 'Contact',
      'nav.book': 'Book Direct',
      'cta.bookWhatsapp': 'Book Direct on WhatsApp',

      'hero.badgeCgh': '900m from Congonhas (CGH)',
      'hero.badgeMetro': '200m from future Washington Luís Station',
      'hero.title': 'Your home in São Paulo,<br /><span class="text-gradient">your way,</span> in your time.',
      'hero.desc': 'Just a few minutes’ walk from <strong class="text-ink">Congonhas Airport (CGH)</strong>, at <strong class="text-ink">Rua Visconde de Ourém, 200</strong>. Private and shared rooms with bed linen included, <strong class="text-ink">Day Use</strong>, <strong class="text-ink">Luggage Storage</strong>, and direct WhatsApp support with our <strong class="text-tealdark">Best Direct Rate</strong>.',
      'hero.ctaPrimary': 'Book Direct on WhatsApp',
      'hero.ctaSecondary': 'Day Use & Luggage Storage',
      'hero.chip1Label': 'CGH Airport',
      'hero.chip2Label': 'Line 17-Gold',
      'hero.floatBadge': 'Direct Booking',

      'about.sinceLabel': 'Since',
      'about.sinceValue': 'Feb / 2025',
      'about.checkinLabel': 'Flexible Check-in',
      'about.eyebrow': 'About Us',
      'about.title': 'Real hospitality since February 2025',
      'about.p1': '<strong class="text-ink">Le House Hostel SP</strong> opened in <strong class="text-ink">February 2025</strong> with a simple, genuine mission: offering a clean, safe, and welcoming stay in <strong class="text-ink">Jardim Aeroporto</strong> for travelers flying in or out of Congonhas Airport, visiting São Paulo for business or events, or looking for a comfortable rest between flights.',
      'about.p2': 'Living by our motto <strong class="text-tealdark">“Do seu jeito, no seu tempo”</strong> (your way, in your time), we welcome guests from Brazil and around the world in private and shared rooms — always with warm human service, flexibility, and the freedom to feel at home, whether for a few hours of Day Use or a full stay.',
      'about.b1': '900m from Congonhas Airport (CGH)',
      'about.b2': '200m from Washington Luís Station',
      'about.b3': 'Family & pet-friendly environment',
      'about.b4': 'Direct support on WhatsApp',
      'about.igCta': 'Follow on Instagram',
      'about.spacesCta': 'Explore our spaces',

      'spaces.eyebrow': 'Our Spaces',
      'spaces.title': 'See every corner of the hostel',
      'spaces.desc': 'Real photos of our spaces: living room, shared bunk rooms, private room, reception, outdoor area, and kitchen. Click any photo to enlarge.',
      'spaces.c1Title': 'Living Room',
      'spaces.c1Sub': 'Cozy sofa, TV, and bright lounge area',
      'spaces.c1Lightbox': 'Living Room — Bright and airy lounge with a comfortable sofa, TV, and natural light.',
      'spaces.c2Title': 'Shared Bunk Rooms',
      'spaces.c2Sub': 'Bed linen included & individual lockers',
      'spaces.c2Lightbox': 'Shared Bunk Rooms — Sturdy wooden triple bunks with fresh bed linen, blankets, and individual lockers.',
      'spaces.c3Title': 'Private Room',
      'spaces.c3Sub': 'Privacy, TV, and complete bedding ready for rest',
      'spaces.c3Lightbox': 'Private Double Room — Comfort, privacy, warm lighting, and fresh towels ready upon arrival.',
      'spaces.c4Title': 'Reception & Luggage Storage',
      'spaces.c4Sub': 'Friendly welcome & safe bag storage',
      'spaces.c4Lightbox': 'Reception & Luggage Storage — Friendly hospitality, traveler world map, and secure luggage drop-off.',
      'spaces.c5Title': 'Outdoor Area',
      'spaces.c5Sub': 'Charming open-air corner to unwind',
      'spaces.c5Lightbox': 'Outdoor Area — Cozy outdoor bench with warm string lights and fresh air.',
      'spaces.c6Title': 'Kitchen',
      'spaces.c6Sub': 'Clean and practical for preparing your meals',
      'spaces.c6Lightbox': 'Kitchen — Clean, organized shared kitchen with dining table and essentials.',
      'spaces.c7Title': 'Extra comfort in shared rooms',
      'spaces.c7Sub': 'Freshly laundered sheets and soft blankets',
      'spaces.c7Lightbox': 'Shared Bunk Room Detail — Solid wood structure, crisp white linens, and cozy blankets.',
      'spaces.c8Title': 'Private room with TV',
      'spaces.c8Sub': 'Ideal for pre- or post-flight rest',
      'spaces.c8Lightbox': 'Private Room with TV — Television, fan, fresh towels, and welcome amenities.',

      'services.eyebrow': 'Services & Amenities',
      'services.title': 'Designed for real travelers',
      'services.desc': 'Tailored services for Congonhas layovers, day trips in São Paulo, or a smooth, stress-free overnight stay.',
      'services.s1Badge': 'Hourly stay',
      'services.s1Title': 'Day Use',
      'services.s1Desc': 'Need to rest, take a shower, or work between flights? Book by the hour without paying for a full night.',
      'services.s1Cta': 'Ask about Day Use on WhatsApp',
      'services.s2Badge': 'Safe & Easy',
      'services.s2Title': 'Luggage Storage',
      'services.s2Desc': 'Leave your bags safely 900m from Congonhas Airport and explore São Paulo hands-free before check-in or after check-out.',
      'services.s2Cta': 'Ask about Luggage Storage on WhatsApp',
      'services.s3Title': 'Bed Linen Included',
      'services.s3Desc': 'Fresh sheets, pillow, and blanket are already included in your booking — no hidden extras at arrival.',
      'services.s4Title': 'Family & Pet Friendly',
      'services.s4Desc': 'A warm, welcoming space that gladly hosts families with children and their beloved pets.',
      'services.s5Title': 'Discounted Parking',
      'services.s5Desc': 'Arriving by car? Enjoy an exclusive guest discount at a partner parking lot right next to the hostel.',
      'services.s6Title': 'Flexible Check-in',
      'services.s6Desc': 'Standard Check-in at 13:00 and Check-out at 12:00, with flexible timing arranged via WhatsApp to match your flight.',
      'services.e1': 'Free Wi-Fi',
      'services.e2': 'Equipped kitchen',
      'services.e3': 'Living room with TV',
      'services.e4': 'Air conditioning / Fans',
      'services.e5': 'Optional breakfast',
      'services.quickAsk': 'Ask a quick question →',

      'direct.badge': 'Exclusive Benefit • Direct on WhatsApp',
      'direct.title': 'Book direct with the hostel for our Best Direct Rate',
      'direct.desc': 'Message our front desk directly on WhatsApp for our best available rate, instant confirmation, and easy arrangements for <strong class="text-white">Flexible Check-in</strong>, <strong class="text-white">Day Use</strong>, or <strong class="text-white">Luggage Storage</strong>.',
      'direct.b1Title': 'Best Direct Rate',
      'direct.b1Sub': 'Exclusive condition when booking directly with us',
      'direct.b2Title': 'Fast reply',
      'direct.b2Sub': 'Friendly human support & instant confirmation',
      'direct.b3Title': 'All in one place',
      'direct.b3Sub': 'Overnight stay, Day Use, or Luggage Storage',
      'direct.ctaSecondary': 'Check Day Use & Luggage Storage',
      'direct.phoneNote': 'Direct support • +55 (11) 94348-9008',

      'location.eyebrow': 'Strategic Location',
      'location.title': 'Right in the heart of Jardim Aeroporto',
      'location.cghLabel': 'Congonhas Airport (CGH)',
      'location.cghDist': '900 meters away',
      'location.cghHint': 'Quick access on foot or by car',
      'location.metroLabel': 'Future Washington Luís Station',
      'location.metroDist': '200 meters away',
      'location.metroHint': 'Metro Line 17-Gold',
      'location.plusCode': 'Plus Code: <strong class="text-ink font-semibold">989M+98</strong>, Jardim Aeroporto, São Paulo - SP',
      'location.mapsCta': 'Get directions on Maps',
      'location.plusCta': 'Open code 989M+98',
      'location.overlayDesc': '900m from Congonhas Airport (CGH) and 200m from the future Washington Luís Station (Line 17-Gold).',

      'contact.eyebrow': 'Direct Contact',
      'contact.title': 'Get in touch with us',
      'contact.desc': 'Need a quick answer? Message us on WhatsApp for Direct Booking, Day Use, or Luggage Storage — or fill out the form.',
      'contact.waLabel': 'WhatsApp (Book Direct)',
      'contact.igLabel': 'Official Instagram',
      'contact.phoneLabel': 'Phone',
      'contact.addrLabel': 'Address',
      'contact.note': '<strong class="text-ink">Flexible Check-in (standard 13:00)</strong> • <strong class="text-ink">Check-out 12:00.</strong> Share your dates, flight time, or interest in Day Use / Luggage Storage for a faster reply.',

      'form.title': 'Request a quote on WhatsApp',
      'form.subtitle': 'Fill in the fields — we will open WhatsApp with your message ready to send.',
      'form.nameLabel': 'Name *',
      'form.namePh': 'Your name',
      'form.phoneLabel': 'WhatsApp / Phone *',
      'form.phonePh': '+55 (11) 90000-0000',
      'form.emailLabel': 'Email',
      'form.emailPh': 'you@email.com',
      'form.serviceLabel': 'Service of interest *',
      'form.opt1': 'Direct Booking',
      'form.opt2': 'Day Use (Hourly Stay)',
      'form.opt3': 'Luggage Storage',
      'form.opt4': 'Private Room',
      'form.opt5': 'Shared Bunk Room',
      'form.opt6': 'Other Inquiries',
      'form.msgLabel': 'Message (dates, flight time, guests) *',
      'form.msgPh': 'E.g.: Hello! Arriving at Congonhas on the 15th at 10am, 2 guests...',
      'form.submit': 'Send via WhatsApp',
      'form.helper': 'Clicking send opens WhatsApp with your pre-filled message — just hit send.',

      'footer.dist': '900m from Congonhas Airport (CGH) • 200m from future Washington Luís Station',
      'footer.navHeading': 'Navigation',
      'footer.home': 'Home',
      'footer.services': 'Services & Amenities',
      'footer.supportHeading': 'Direct Support',
      'footer.checkin': 'Check-in: <strong class="text-white">13:00 (flexible on request)</strong>',
      'footer.servicesList': 'Services: <strong class="text-white">Stay, Day Use & Luggage Storage</strong>',
      'footer.dayuseCta': 'Check Day Use / Luggage Storage',
      'footer.since': 'Since February 2025.',

      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid phone/WhatsApp number.',
        email: 'Please enter a valid email address.',
        subject: 'Please choose a service.',
        message: 'Please write a short message with your dates or question.',
        review: 'Please review the highlighted fields before sending.',
        opening: 'Opening WhatsApp with your message ready...'
      },
      waMessages: {
        reserve: 'Hello Le House Hostel! I saw your website and would like to check availability and your Best Direct Rate.',
        dayuse: 'Hello Le House Hostel! I saw your website and would like to check Day Use availability and rates.',
        luggage: 'Hello Le House Hostel! I saw your website and would like to ask about Luggage Storage near Congonhas Airport.',
        dayuse_luggage: 'Hello Le House Hostel! I saw your website and would like to check rates for Day Use and Luggage Storage.',
        amenities: 'Hello Le House Hostel! I saw your website and have a quick question about your amenities and services.'
      }
    }
  };

  let currentLang = 'pt';

  const applyLanguage = (lang) => {
    const safeLang = lang === 'en' ? 'en' : 'pt';
    currentLang = safeLang;
    const dict = TRANSLATIONS[safeLang];

    document.documentElement.lang = safeLang === 'en' ? 'en' : 'pt-BR';
    document.title = dict.metaTitle;

    try {
      localStorage.setItem(LANG_STORAGE_KEY, safeLang);
    } catch (_) {
      // Ignora caso localStorage esteja indisponível
    }

    // Textos simples
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Textos com HTML interno controlado
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Legendas do lightbox da galeria
    document.querySelectorAll('[data-i18n-caption]').forEach((el) => {
      const key = el.getAttribute('data-i18n-caption');
      if (key && dict[key] !== undefined) {
        el.setAttribute('data-lightbox-caption', dict[key]);
      }
    });

    // Valores das <option> do select para chegar traduzido no WhatsApp
    const selectEl = document.getElementById('f-assunto');
    if (selectEl) {
      selectEl.querySelectorAll('option[data-i18n]').forEach((opt) => {
        const key = opt.getAttribute('data-i18n');
        if (key && dict[key] !== undefined) {
          opt.value = dict[key];
        }
      });
    }

    // Atualiza todos os links do WhatsApp com mensagem no idioma ativo
    document.querySelectorAll('[data-wa-key]').forEach((link) => {
      const waKey = link.getAttribute('data-wa-key');
      const msg = dict.waMessages[waKey] || dict.waMessages.reserve;
      link.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`);
    });

    // Estado visual dos botões [ PT | EN ]
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-btn') === safeLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  };

  // Inicializa idioma salvo (default PT)
  let savedLang = 'pt';
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'pt') savedLang = stored;
  } catch (_) {}

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  applyLanguage(savedLang);

  // Ano automático no rodapé
  const anoEl = document.getElementById('ano');
  if (anoEl) {
    anoEl.textContent = String(new Date().getFullYear());
  }

  // Sombra no header ao rolar
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');

  const setMenuState = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mobileMenu.classList.toggle('mobile-open', open);
    mobileMenu.classList.toggle('mobile-collapsed', !open);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
    }
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  // Animação reveal ao rolar
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Lightbox para as fotos reais da estrutura
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      const src = card.getAttribute('data-lightbox-src');
      const caption = card.getAttribute('data-lightbox-caption') || '';
      const img = card.querySelector('img');
      lightboxImg.src = src || '';
      lightboxImg.alt = img ? img.alt : caption;
      lightboxCaption.textContent = caption;
      lightbox.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      setMenuState(false);
    }
  });

  // Validação e envio do formulário para o WhatsApp (bilíngue)
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  const setFieldError = (input, message) => {
    const errEl = document.querySelector(`[data-error-for="${input.id}"]`);
    if (errEl) errEl.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
  };

  if (form) {
    const nome = document.getElementById('f-nome');
    const tel = document.getElementById('f-tel');
    const email = document.getElementById('f-email');
    const assunto = document.getElementById('f-assunto');
    const msg = document.getElementById('f-msg');

    [nome, tel, email, assunto, msg].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => setFieldError(input, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const errs = TRANSLATIONS[currentLang].errors;
      let valid = true;

      if (!nome.value.trim()) {
        setFieldError(nome, errs.name);
        valid = false;
      }

      if (!tel.value.trim() || tel.value.replace(/\D/g, '').length < 8) {
        setFieldError(tel, errs.phone);
        valid = false;
      }

      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        setFieldError(email, errs.email);
        valid = false;
      }

      if (!assunto.value.trim()) {
        setFieldError(assunto, errs.subject);
        valid = false;
      }

      if (!msg.value.trim() || msg.value.trim().length < 6) {
        setFieldError(msg, errs.message);
        valid = false;
      }

      if (!valid) {
        if (statusEl) {
          statusEl.textContent = errs.review;
          statusEl.className = 'mt-4 text-sm font-medium rounded-xl px-4 py-3 bg-coral/10 text-coral border border-coral/25';
        }
        return;
      }

      const linhas =
        currentLang === 'en'
          ? [
              `Hello Le House Hostel SP! I saw your website and would like more information.`,
              `*Name:* ${nome.value.trim()}`,
              `*Phone/WhatsApp:* ${tel.value.trim()}`,
              email.value.trim() ? `*Email:* ${email.value.trim()}` : null,
              `*Service:* ${assunto.value.trim()}`,
              `*Message:* ${msg.value.trim()}`
            ].filter(Boolean)
          : [
              `Olá! Vim pelo site do *Le House Hostel SP*.`,
              `*Nome:* ${nome.value.trim()}`,
              `*Telefone:* ${tel.value.trim()}`,
              email.value.trim() ? `*E-mail:* ${email.value.trim()}` : null,
              `*Interesse:* ${assunto.value.trim()}`,
              `*Mensagem:* ${msg.value.trim()}`
            ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(linhas.join('\n'))}`;

      if (statusEl) {
        statusEl.textContent = errs.opening;
        statusEl.className = 'mt-4 text-sm font-medium rounded-xl px-4 py-3 bg-teal/15 text-tealdark border border-teal/30';
      }

      window.open(url, '_blank', 'noopener');
    });
  }
})();
