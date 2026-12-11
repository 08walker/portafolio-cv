/* ============================================================
   David Cruz López — CV
   Internacionalización (ES por defecto / EN / FR)
   ============================================================ */
(function () {
    'use strict';

    var STORAGE_KEY = 'cv-lang';
    var DEFAULT_LANG = 'es';

    var translations = {
        es: {
            meta: { description: 'Curriculum Vitae de David Cruz López, Full Stack Developer especializado en Laravel, PHP y MySQL.' },
            og: {
                locale: 'es_ES',
                title: 'David Cruz López — Full Stack Developer | Laravel & PHP',
                description: 'Ingeniero Informático especializado en Laravel / PHP: arquitectura backend, REST APIs, e-commerce con pasarelas de pago y sistemas administrativos. Más de 12 plataformas entregadas.'
            },
            a11y: {
                menu: 'Menú',
                scrollDown: 'Bajar',
                backToTop: 'Volver arriba',
                downloadCv: 'Descargar CV en PDF'
            },
            nav: {
                home: 'Inicio', about: 'Sobre Mí', skills: 'Habilidades', experience: 'Experiencia',
                projects: 'Proyectos', education: 'Formación', contact: 'Contacto'
            },
            hero: {
                available: 'Disponible para nuevos proyectos',
                greeting: 'Hola, soy',
                roles: ['Full Stack Developer', 'Especialista en Laravel / PHP', 'Arquitectura Backend & REST APIs', 'E-commerce y Sistemas Administrativos'],
                text: 'Ingeniero Informático con sólida experiencia en el desarrollo de aplicaciones web escalables y robustas, especializado en el ecosistema <strong>Laravel / PHP</strong>. Diseño arquitecturas backend, REST APIs y soluciones completas Full Stack para e-commerce, logística, turismo y administración empresarial.',
                btnContact: 'Contáctame',
                btnCv: 'Descargar CV',
                btnProjects: 'Ver Proyectos',
                location: 'La Habana, Cuba'
            },
            about: {
                eyebrow: 'Perfil', title: 'Sobre Mí',
                lead: 'Desarrollador Full Stack graduado de Ingeniería Informática en la Universidad Tecnológica de La Habana «José Antonio Echeverría» (CUJAE).',
                p1: 'Me especializo en el desarrollo web con <strong>Laravel</strong>, trabajando con PHP, MySQL, JavaScript, CSS y HTML. Mi pasión es el backend: el diseño de arquitecturas, la modelación de datos y las APIs que sostienen cualquier plataforma seria.',
                p2: 'He construido e-commerce con pasarelas de pago (Clip, Stripe, PayPal, Zelle), sistemas de reservas y facturación para turismo, plataformas logísticas de transporte y paneles administrativos con roles, permisos y auditoría. Antes de dedicarme por completo al desarrollo trabajé como analista agroindustrial, experiencia que me dio una perspectiva muy práctica sobre optimización de procesos y toma de decisiones basada en datos.',
                stat1: 'Años en desarrollo web', stat2: 'Proyectos entregados', stat3: 'Pasarelas de pago integradas',
                skill1: { desc: 'Laravel, PHP, REST APIs, arquitectura MVC y capa de servicios' },
                skill2: { desc: 'HTML5, CSS3, JavaScript, Bootstrap, jQuery' },
                skill3: { title: 'Bases de Datos', desc: 'MySQL, diseño y optimización de esquemas relacionales' },
                skill4: { title: 'Pagos', desc: 'Clip, Stripe, PayPal, Zelle y webhooks idempotentes' }
            },
            skills: {
                title: 'Habilidades',
                backend: { chip4: 'Arquitectura Backend' },
                data: { title: 'Datos', chip2: 'Diseño de BD', chip3: 'Optimización', chip4: 'Reportes y gráficos' },
                tools: { title: 'Herramientas', chip7: 'Generación de PDF' },
                specialties: {
                    title: 'Especialidades',
                    chip1: 'Desarrollo Full Stack', chip2: 'Arquitectura Backend', chip4: 'Sistemas Administrativos',
                    chip5: 'Sistemas Logísticos', chip6: 'Gestión de Transporte', chip8: 'Automatización de Procesos',
                    chip9: 'Integración de Pasarelas de Pago', chip10: 'Optimización de Bases de Datos'
                }
            },
            experience: {
                eyebrow: 'Trayectoria', title: 'Experiencia Profesional',
                item1: {
                    role: 'Full Stack Developer Freelance', date: 'Noviembre 2025 - Actualidad',
                    desc: 'Desarrollo independiente de plataformas web a medida bajo marca propia, gestionando proyectos en paralelo para distintos clientes.',
                    sub4: {
                        date: 'Mayo 2026 - Actualidad',
                        li1: 'Plataforma SaaS multi-negocio de reservas online (peluquerías, clínicas, talleres, restaurantes) con Laravel 10, React, Inertia.js y Tailwind CSS: cada negocio gestiona su ficha pública, servicios, equipo y agenda.',
                        li2: 'Motor de disponibilidad en tiempo real (horarios, ausencias, capacidad de servicios y recursos físicos) con bloqueo transaccional para evitar dobles reservas.',
                        li3: 'Monetización con planes de suscripción que activan módulos y fijan límites de uso, con prueba gratuita, renovaciones, cupones y facturación automática.',
                        li4: 'Control de acceso en dos capas, roles (Spatie Permission) y funciones del plan contratado, aplicado en backend e interfaz.',
                        li5: 'Módulos de membresías, eventos con aforo, check-in con QR, pases en PDF, reseñas e informes exportables a Excel/CSV.',
                        li6: 'API REST versionada con Sanctum y documentación automática, Google OAuth, auditoría, tareas programadas y SEO técnico (sitemap, Open Graph, JSON-LD).',
                        li7: 'Unos 540 tests automatizados con PHPUnit sobre reservas, disponibilidad, pagos y permisos.'
                    },
                    sub1: {
                        date: 'Mayo 2026 - Actualidad',
                        li1: 'Plataforma de reservas de excursiones y transfers para el Caribe desarrollada en Laravel 10.',
                        li2: 'Módulo de cotización de transfers: gestión de flota, choferes, tipos de vehículo, tarifas por distancia y por hora.',
                        li3: 'Sistema de facturación con múltiples ítems/servicios y generación de facturas y vouchers en PDF.',
                        li4: 'Panel administrativo con roles y permisos (Spatie Laravel Permission) y registro de auditoría.'
                    },
                    sub2: {
                        date: 'Febrero 2026 - Mayo 2026',
                        li1: 'E-commerce de vendedor único para productos alimenticios, con arquitectura MVC y capa de servicios.',
                        li2: 'Integración de múltiples pasarelas: Stripe Checkout (PCI compliant), PayPal, Zelle y pago contra entrega.',
                        li3: 'Procesamiento idempotente de webhooks de Stripe para evitar duplicidad en cambios de estado de pedidos.',
                        li4: 'Módulo de envíos con precios por municipio y seguimiento de paquetes.'
                    },
                    sub3: {
                        date: 'Noviembre 2025 - Febrero 2026',
                        li1: 'E-commerce en Laravel para envío de productos a Cuba desde el exterior, con catálogo, carrito persistente y checkout geolocalizado (país / provincia / municipio / reparto).',
                        li2: 'Integración de pagos con Clip y Zelle, con confirmación automática vía webhook.',
                        li3: 'Panel administrativo (AdminLTE) con gestión de órdenes, productos, categorías, usuarios y gráficos de ingresos.',
                        li4: 'Autenticación con Google OAuth y verificación de correo electrónico.'
                    }
                },
                item2: {
                    role: 'Full Stack Developer', date: 'Noviembre 2025 - Febrero 2026 · La Habana, Cuba',
                    li1: 'Liderazgo técnico en el desarrollo de una plataforma e-commerce para productos farmacéuticos con Laravel 10.',
                    li2: 'Diseño e implementación de la lógica de negocio para registro de clientes, pedidos y pagos.',
                    li3: 'Automatización de pagos mediante integración de la pasarela Clip.',
                    li4: 'Desarrollo de panel administrativo, gestión de usuarios y sistema de suscripciones.',
                    li5: 'Dashboards y gráficos analíticos.'
                },
                item3: {
                    role: 'Full Stack Developer', date: 'Noviembre 2024 - Noviembre 2025 · La Habana, Cuba',
                    li1: 'Desarrollo de un sistema integral para la administración de gimnasios.',
                    li2: 'Motor de reservas con disponibilidad en tiempo real.',
                    li3: 'Sistema de notificaciones automáticas por correo.',
                    li4: 'Módulos financieros, cálculo automático de salarios y reportes de ingresos y gastos.',
                    sub1: { title: 'Módulo de cafetería — ampliación posterior', date: 'Abril 2026 · contrato freelance puntual', li1: 'Gestión de inventario, productos elaborados, menús, pedidos y recibos.' }
                },
                item4: {
                    role: 'Full Stack Developer Freelance', company: 'Proyectos independientes', date: 'Mayo 2024 - Noviembre 2024',
                    sub1: { country: '(Polonia)', li1: 'Plataforma para agencia de viajes con catálogo automatizado, pasarela de pagos, facturación y automatización de correos electrónicos.' },
                    sub2: { li1: 'Sistema logístico para transporte: gestión de vehículos y choferes, cálculo de recorridos y facturación automática.' },
                    sub3: { li1: 'Plataforma para transporte y turismo con sistema de reservas y automatización del flujo de clientes.' },
                    sub4: { li1: 'Plataforma corporativa para servicios de importación y exportación entre Chile y Cuba.' }
                },
                item5: {
                    date: 'Mayo 2023 - Marzo 2024',
                    li1: 'Desarrollo del core administrativo de una plataforma de última milla.',
                    li2: 'Sistema de roles y permisos.',
                    li3: 'Gestión operativa de mensajeros y herramientas administrativas.'
                },
                item6: {
                    role: 'Full Stack Developer', date: 'Abril 2022 - Septiembre 2023',
                    li1: 'Desarrollo y mantenimiento de una plataforma de envíos internacionales.',
                    li2: 'Sistema para clientes mayoristas con gestión de saldo, recargas e historial de pedidos.',
                    li3: 'Optimización del rendimiento mediante Cloudflare.'
                },
                item7: {
                    role: 'Especialista en Uso Racional de los Recursos', date: 'Octubre 2022 - Octubre 2024',
                    li1: 'Control nacional de recursos energéticos y optimización del consumo.',
                    li2: 'Análisis estadístico y elaboración de reportes.',
                    li3: 'Desarrollo de estrategias para la eficiencia energética.'
                },
                item8: {
                    role: 'Analista Agroindustrial A', date: 'Octubre 2017 - Octubre 2022',
                    li1: 'Elaboración de reportes nacionales y soporte a la toma de decisiones.',
                    li2: 'Desarrollo de sistemas de control de transporte.',
                    li3: 'Gestión de contenedores, equipos y choferes, y manejo de incidencias.'
                },
                item9: {
                    role: 'Analista Agroindustrial B', date: 'Diciembre 2016 - Octubre 2017',
                    li1: 'Elaboración de reportes comerciales y análisis estadístico.',
                    li2: 'Apoyo en la toma de decisiones y optimización de procesos comerciales.'
                }
            },
            projects: {
                eyebrow: 'Portafolio', title: 'Proyectos Destacados',
                item1: { desc: 'Reservas de excursiones y transfers en el Caribe: cotización por distancia y hora, gestión de flota y choferes, facturación y vouchers en PDF.' },
                item2: { desc: 'E-commerce de productos alimenticios con Stripe Checkout, PayPal, Zelle y pago contra entrega, webhooks idempotentes y módulo de envíos por municipio.', tag4: 'MVC + Servicios' },
                item3: { desc: 'Envío de productos a Cuba desde el exterior: carrito persistente, checkout geolocalizado, pagos Clip y Zelle con confirmación por webhook y panel AdminLTE.' },
                item4: { link: 'E-commerce farmacéutico', desc: 'Plataforma de venta de productos farmacéuticos con registro de clientes, pedidos, suscripciones, pagos automatizados con Clip y dashboards analíticos.' },
                item5: { desc: 'Sistema integral para gimnasios: reservas con disponibilidad en tiempo real, notificaciones por correo, módulos financieros, salarios y módulo de cafetería.' },
                item6: { desc: 'Plataforma de envíos internacionales con subsistema para clientes mayoristas: gestión de saldo, recargas, historial de pedidos y optimización con Cloudflare.' },
                item7: { desc: 'Core administrativo para plataforma de mensajería de última milla: roles y permisos, gestión operativa de mensajeros y herramientas internas.' },
                item8: { desc: 'Plataforma para agencia de viajes en Polonia con catálogo automatizado, pasarela de pagos, facturación y automatización de correos electrónicos.' },
                item9: { desc: 'Plataforma corporativa para la gestión de servicios de importación y exportación entre Chile y Cuba.' }
            },
            education: {
                eyebrow: 'Formación', title: 'Educación e Idiomas',
                item1: { title: 'Ingeniería Informática' },
                item2: { title: 'DELF B1 — Francés', place: 'Alianza Francesa de La Habana' },
                item3: { title: 'Idiomas', place: 'Español (nativo) · Inglés (B1) · Francés (DELF B1)' }
            },
            footer: {
                role: 'Full Stack Developer especializado en Laravel · La Habana, Cuba',
                copyright: '© 2026 David Cruz López. Todos los derechos reservados.'
            }
        },
        en: {
            meta: { description: 'Resume of David Cruz López, Full Stack Developer specialized in Laravel, PHP and MySQL.' },
            og: {
                locale: 'en_US',
                title: 'David Cruz López — Full Stack Developer | Laravel & PHP',
                description: 'Computer Engineer specialized in Laravel / PHP: backend architecture, REST APIs, e-commerce with payment gateways and administrative systems. 12+ platforms delivered.'
            },
            a11y: {
                menu: 'Menu',
                scrollDown: 'Scroll down',
                backToTop: 'Back to top',
                downloadCv: 'Download CV as PDF'
            },
            nav: {
                home: 'Home', about: 'About Me', skills: 'Skills', experience: 'Experience',
                projects: 'Projects', education: 'Education', contact: 'Contact'
            },
            hero: {
                available: 'Available for new projects',
                greeting: "Hi, I'm",
                roles: ['Full Stack Developer', 'Laravel / PHP Specialist', 'Backend Architecture & REST APIs', 'E-commerce & Administrative Systems'],
                text: "Computer Engineer with solid experience building scalable, robust web applications, specialized in the <strong>Laravel / PHP</strong> ecosystem. I design backend architectures, REST APIs and complete Full Stack solutions for e-commerce, logistics, tourism and business administration.",
                btnContact: 'Contact Me',
                btnCv: 'Download CV',
                btnProjects: 'View Projects',
                location: 'Havana, Cuba'
            },
            about: {
                eyebrow: 'Profile', title: 'About Me',
                lead: 'Full Stack Developer, graduate in Computer Engineering from the Technological University of Havana «José Antonio Echeverría» (CUJAE).',
                p1: 'I specialize in web development with <strong>Laravel</strong>, working with PHP, MySQL, JavaScript, CSS and HTML. My passion is the backend: architecture design, data modeling and the APIs that power any serious platform.',
                p2: 'I have built e-commerce platforms with payment gateways (Clip, Stripe, PayPal, Zelle), booking and billing systems for tourism, logistics platforms for transportation, and admin panels with roles, permissions and audit trails. Before dedicating myself fully to development I worked as an agro-industrial analyst, an experience that gave me a very practical perspective on process optimization and data-driven decision making.',
                stat1: 'Years in web development', stat2: 'Projects delivered', stat3: 'Payment gateways integrated',
                skill1: { desc: 'Laravel, PHP, REST APIs, MVC architecture and service layer' },
                skill2: { desc: 'HTML5, CSS3, JavaScript, Bootstrap, jQuery' },
                skill3: { title: 'Databases', desc: 'MySQL, design and optimization of relational schemas' },
                skill4: { title: 'Payments', desc: 'Clip, Stripe, PayPal, Zelle and idempotent webhooks' }
            },
            skills: {
                title: 'Skills',
                backend: { chip4: 'Backend Architecture' },
                data: { title: 'Data', chip2: 'DB Design', chip3: 'Optimization', chip4: 'Reports & Charts' },
                tools: { title: 'Tools', chip7: 'PDF Generation' },
                specialties: {
                    title: 'Specialties',
                    chip1: 'Full Stack Development', chip2: 'Backend Architecture', chip4: 'Administrative Systems',
                    chip5: 'Logistics Systems', chip6: 'Transportation Management', chip8: 'Process Automation',
                    chip9: 'Payment Gateway Integration', chip10: 'Database Optimization'
                }
            },
            experience: {
                eyebrow: 'Career', title: 'Professional Experience',
                item1: {
                    role: 'Freelance Full Stack Developer', date: 'November 2025 - Present',
                    desc: 'Independent development of custom web platforms under my own brand, managing parallel projects for different clients.',
                    sub4: {
                        date: 'May 2026 - Present',
                        li1: 'Multi-tenant SaaS online booking platform (hair salons, clinics, workshops, restaurants) built with Laravel 10, React, Inertia.js and Tailwind CSS: each business manages its public profile, services, staff and schedule.',
                        li2: 'Real-time availability engine (staff schedules, absences, service capacity and physical resources) with transactional locking to prevent double bookings.',
                        li3: 'Monetization through subscription plans that enable modules and set usage limits, with free trial, renewals, coupons and automatic invoicing.',
                        li4: 'Two-layer access control, roles (Spatie Permission) and subscribed plan features, enforced in both backend and UI.',
                        li5: 'Modules for memberships, capacity-limited events, QR check-in, PDF booking passes, reviews and Excel/CSV exportable reports.',
                        li6: 'Versioned REST API with Sanctum and auto-generated docs, Google OAuth, audit logging, scheduled jobs and technical SEO (sitemap, Open Graph, JSON-LD).',
                        li7: 'Around 540 automated PHPUnit tests covering bookings, availability, payments and permissions.'
                    },
                    sub1: {
                        date: 'May 2026 - Present',
                        li1: 'Excursion and transfer booking platform for the Caribbean, built with Laravel 10.',
                        li2: 'Transfer quoting module: fleet, driver and vehicle type management, distance- and hour-based rates.',
                        li3: 'Billing system with multiple items/services and PDF invoice and voucher generation.',
                        li4: 'Admin panel with roles and permissions (Spatie Laravel Permission) and audit logging.'
                    },
                    sub2: {
                        date: 'February 2026 - May 2026',
                        li1: 'Single-vendor e-commerce for food products, with MVC architecture and service layer.',
                        li2: 'Integration of multiple gateways: Stripe Checkout (PCI compliant), PayPal, Zelle and cash on delivery.',
                        li3: 'Idempotent processing of Stripe webhooks to prevent duplicate order status changes.',
                        li4: 'Shipping module with per-municipality pricing and package tracking.'
                    },
                    sub3: {
                        date: 'November 2025 - February 2026',
                        li1: 'Laravel e-commerce for shipping products to Cuba from abroad, with catalog, persistent cart and geolocated checkout (country / province / municipality / neighborhood).',
                        li2: 'Payment integration with Clip and Zelle, with automatic confirmation via webhook.',
                        li3: 'Admin panel (AdminLTE) with order, product, category and user management and revenue charts.',
                        li4: 'Authentication with Google OAuth and email verification.'
                    }
                },
                item2: {
                    role: 'Full Stack Developer', date: 'November 2025 - February 2026 · Havana, Cuba',
                    li1: 'Technical leadership in the development of an e-commerce platform for pharmaceutical products with Laravel 10.',
                    li2: 'Design and implementation of business logic for customer registration, orders and payments.',
                    li3: 'Payment automation through integration of the Clip gateway.',
                    li4: 'Development of an admin panel, user management and subscription system.',
                    li5: 'Dashboards and analytics charts.'
                },
                item3: {
                    role: 'Full Stack Developer', date: 'November 2024 - November 2025 · Havana, Cuba',
                    li1: 'Development of a comprehensive gym management system.',
                    li2: 'Booking engine with real-time availability.',
                    li3: 'Automatic email notification system.',
                    li4: 'Financial modules, automatic salary calculation and income/expense reports.',
                    sub1: { title: 'Cafeteria module — later expansion', date: 'April 2026 · one-off freelance contract', li1: 'Inventory management, prepared products, menus, orders and receipts.' }
                },
                item4: {
                    role: 'Freelance Full Stack Developer', company: 'Independent Projects', date: 'May 2024 - November 2024',
                    sub1: { country: '(Poland)', li1: 'Travel agency platform with automated catalog, payment gateway, billing and email automation.' },
                    sub2: { li1: 'Logistics system for transportation: vehicle and driver management, route calculation and automatic billing.' },
                    sub3: { li1: 'Transportation and tourism platform with booking system and automated customer flow.' },
                    sub4: { li1: 'Corporate platform for import and export services between Chile and Cuba.' }
                },
                item5: {
                    date: 'May 2023 - March 2024',
                    li1: 'Development of the administrative core for a last-mile delivery platform.',
                    li2: 'Roles and permissions system.',
                    li3: 'Operational management of couriers and administrative tools.'
                },
                item6: {
                    role: 'Full Stack Developer', date: 'April 2022 - September 2023',
                    li1: 'Development and maintenance of an international shipping platform.',
                    li2: 'System for wholesale clients with balance management, top-ups and order history.',
                    li3: 'Performance optimization using Cloudflare.'
                },
                item7: {
                    role: 'Rational Resource Use Specialist', date: 'October 2022 - October 2024',
                    li1: 'National control of energy resources and consumption optimization.',
                    li2: 'Statistical analysis and report preparation.',
                    li3: 'Development of energy efficiency strategies.'
                },
                item8: {
                    role: 'Agro-Industrial Analyst A', date: 'October 2017 - October 2022',
                    li1: 'Preparation of national reports and decision-making support.',
                    li2: 'Development of transportation control systems.',
                    li3: 'Management of containers, equipment and drivers, and incident handling.'
                },
                item9: {
                    role: 'Agro-Industrial Analyst B', date: 'December 2016 - October 2017',
                    li1: 'Preparation of commercial reports and statistical analysis.',
                    li2: 'Support for decision-making and optimization of business processes.'
                }
            },
            projects: {
                eyebrow: 'Portfolio', title: 'Featured Projects',
                item1: { desc: 'Excursion and transfer bookings in the Caribbean: distance- and time-based quoting, fleet and driver management, billing and PDF vouchers.' },
                item2: { desc: 'Food products e-commerce with Stripe Checkout, PayPal, Zelle and cash on delivery, idempotent webhooks and per-municipality shipping module.', tag4: 'MVC + Services' },
                item3: { desc: 'Shipping products to Cuba from abroad: persistent cart, geolocated checkout, Clip and Zelle payments with webhook confirmation and AdminLTE panel.' },
                item4: { link: 'Pharmaceutical e-commerce', desc: 'Sales platform for pharmaceutical products with customer registration, orders, subscriptions, automated payments with Clip and analytics dashboards.' },
                item5: { desc: 'Comprehensive gym system: bookings with real-time availability, email notifications, financial modules, payroll and cafeteria module.' },
                item6: { desc: 'International shipping platform with a subsystem for wholesale clients: balance management, top-ups, order history and Cloudflare optimization.' },
                item7: { desc: 'Administrative core for a last-mile delivery platform: roles and permissions, operational courier management and internal tools.' },
                item8: { desc: 'Travel agency platform in Poland with automated catalog, payment gateway, billing and email automation.' },
                item9: { desc: 'Corporate platform for managing import and export services between Chile and Cuba.' }
            },
            education: {
                eyebrow: 'Education', title: 'Education & Languages',
                item1: { title: 'Computer Engineering' },
                item2: { title: 'DELF B1 — French', place: 'Alliance Française de La Habana' },
                item3: { title: 'Languages', place: 'Spanish (native) · English (B1) · French (DELF B1)' }
            },
            footer: {
                role: 'Full Stack Developer specialized in Laravel · Havana, Cuba',
                copyright: '© 2026 David Cruz López. All rights reserved.'
            }
        },
        fr: {
            meta: { description: 'CV de David Cruz López, développeur Full Stack spécialisé en Laravel, PHP et MySQL.' },
            og: {
                locale: 'fr_FR',
                title: 'David Cruz López — Développeur Full Stack | Laravel & PHP',
                description: "Ingénieur informatique spécialisé en Laravel / PHP : architecture backend, API REST, e-commerce avec passerelles de paiement et systèmes de gestion. Plus de 12 plateformes livrées."
            },
            a11y: {
                menu: 'Menu',
                scrollDown: 'Défiler vers le bas',
                backToTop: 'Retour en haut',
                downloadCv: 'Télécharger le CV en PDF'
            },
            nav: {
                home: 'Accueil', about: 'À propos', skills: 'Compétences', experience: 'Expérience',
                projects: 'Projets', education: 'Formation', contact: 'Contact'
            },
            hero: {
                available: 'Disponible pour de nouveaux projets',
                greeting: 'Bonjour, je suis',
                roles: ['Développeur Full Stack', 'Spécialiste Laravel / PHP', 'Architecture Backend & API REST', 'E-commerce & Systèmes de Gestion'],
                text: "Ingénieur informatique avec une solide expérience dans le développement d'applications web évolutives et robustes, spécialisé dans l'écosystème <strong>Laravel / PHP</strong>. Je conçois des architectures backend, des API REST et des solutions Full Stack complètes pour l'e-commerce, la logistique, le tourisme et la gestion d'entreprise.",
                btnContact: 'Contactez-moi',
                btnCv: 'Télécharger le CV',
                btnProjects: 'Voir les Projets',
                location: 'La Havane, Cuba'
            },
            about: {
                eyebrow: 'Profil', title: 'À propos de moi',
                lead: "Développeur Full Stack, diplômé en génie informatique de l'Université Technologique de La Havane « José Antonio Echeverría » (CUJAE).",
                p1: "Je me spécialise dans le développement web avec <strong>Laravel</strong>, en travaillant avec PHP, MySQL, JavaScript, CSS et HTML. Ma passion est le backend : la conception d'architectures, la modélisation des données et les API qui soutiennent toute plateforme sérieuse.",
                p2: "J'ai construit des plateformes e-commerce avec passerelles de paiement (Clip, Stripe, PayPal, Zelle), des systèmes de réservation et de facturation pour le tourisme, des plateformes logistiques de transport et des panneaux d'administration avec rôles, permissions et audit. Avant de me consacrer entièrement au développement, j'ai travaillé comme analyste agro-industriel, une expérience qui m'a donné une perspective très pratique sur l'optimisation des processus et la prise de décision basée sur les données.",
                stat1: 'Années en développement web', stat2: 'Projets livrés', stat3: 'Passerelles de paiement intégrées',
                skill1: { desc: 'Laravel, PHP, API REST, architecture MVC et couche de services' },
                skill2: { desc: 'HTML5, CSS3, JavaScript, Bootstrap, jQuery' },
                skill3: { title: 'Bases de données', desc: 'MySQL, conception et optimisation de schémas relationnels' },
                skill4: { title: 'Paiements', desc: 'Clip, Stripe, PayPal, Zelle et webhooks idempotents' }
            },
            skills: {
                title: 'Compétences',
                backend: { chip4: 'Architecture Backend' },
                data: { title: 'Données', chip2: 'Conception BDD', chip3: 'Optimisation', chip4: 'Rapports et graphiques' },
                tools: { title: 'Outils', chip7: 'Génération de PDF' },
                specialties: {
                    title: 'Spécialités',
                    chip1: 'Développement Full Stack', chip2: 'Architecture Backend', chip4: 'Systèmes Administratifs',
                    chip5: 'Systèmes Logistiques', chip6: 'Gestion du Transport', chip8: 'Automatisation des Processus',
                    chip9: 'Intégration de Passerelles de Paiement', chip10: 'Optimisation des Bases de Données'
                }
            },
            experience: {
                eyebrow: 'Parcours', title: 'Expérience Professionnelle',
                item1: {
                    role: 'Développeur Full Stack Freelance', date: 'Novembre 2025 - Présent',
                    desc: "Développement indépendant de plateformes web sur mesure sous ma propre marque, gérant des projets en parallèle pour différents clients.",
                    sub4: {
                        date: 'Mai 2026 - Présent',
                        li1: "Plateforme SaaS multi-entreprises de réservation en ligne (salons de coiffure, cliniques, ateliers, restaurants) développée avec Laravel 10, React, Inertia.js et Tailwind CSS : chaque entreprise gère sa fiche publique, ses services, son équipe et son agenda.",
                        li2: "Moteur de disponibilité en temps réel (horaires, absences, capacité des services et ressources physiques) avec verrouillage transactionnel pour éviter les doubles réservations.",
                        li3: "Monétisation par forfaits d'abonnement activant des modules et fixant des limites d'utilisation, avec essai gratuit, renouvellements, coupons et facturation automatique.",
                        li4: "Contrôle d'accès à deux niveaux, rôles (Spatie Permission) et fonctionnalités du forfait souscrit, appliqué côté backend et interface.",
                        li5: "Modules d'adhésions, événements à capacité limitée, check-in par QR, pass de réservation en PDF, avis et rapports exportables en Excel/CSV.",
                        li6: "API REST versionnée avec Sanctum et documentation automatique, Google OAuth, journal d'audit, tâches planifiées et SEO technique (sitemap, Open Graph, JSON-LD).",
                        li7: "Environ 540 tests automatisés PHPUnit couvrant les réservations, la disponibilité, les paiements et les permissions."
                    },
                    sub1: {
                        date: 'Mai 2026 - Présent',
                        li1: "Plateforme de réservation d'excursions et de transferts pour les Caraïbes, développée avec Laravel 10.",
                        li2: 'Module de devis de transferts : gestion de la flotte, des chauffeurs, des types de véhicules, tarifs par distance et par heure.',
                        li3: 'Système de facturation avec plusieurs articles/services et génération de factures et bons en PDF.',
                        li4: "Panneau d'administration avec rôles et permissions (Spatie Laravel Permission) et journal d'audit."
                    },
                    sub2: {
                        date: 'Février 2026 - Mai 2026',
                        li1: 'E-commerce mono-vendeur pour produits alimentaires, avec architecture MVC et couche de services.',
                        li2: "Intégration de plusieurs passerelles : Stripe Checkout (conforme PCI), PayPal, Zelle et paiement à la livraison.",
                        li3: 'Traitement idempotent des webhooks Stripe pour éviter les doublons dans les changements de statut des commandes.',
                        li4: "Module d'expédition avec tarifs par municipalité et suivi des colis."
                    },
                    sub3: {
                        date: 'Novembre 2025 - Février 2026',
                        li1: "E-commerce Laravel pour l'envoi de produits à Cuba depuis l'étranger, avec catalogue, panier persistant et paiement géolocalisé (pays / province / municipalité / quartier).",
                        li2: 'Intégration des paiements avec Clip et Zelle, avec confirmation automatique via webhook.',
                        li3: "Panneau d'administration (AdminLTE) avec gestion des commandes, produits, catégories, utilisateurs et graphiques de revenus.",
                        li4: "Authentification avec Google OAuth et vérification de l'e-mail."
                    }
                },
                item2: {
                    role: 'Développeur Full Stack', date: 'Novembre 2025 - Février 2026 · La Havane, Cuba',
                    li1: "Leadership technique dans le développement d'une plateforme e-commerce pour produits pharmaceutiques avec Laravel 10.",
                    li2: "Conception et mise en œuvre de la logique métier pour l'inscription des clients, les commandes et les paiements.",
                    li3: 'Automatisation des paiements grâce à l\'intégration de la passerelle Clip.',
                    li4: "Développement d'un panneau d'administration, gestion des utilisateurs et système d'abonnements.",
                    li5: 'Tableaux de bord et graphiques analytiques.'
                },
                item3: {
                    role: 'Développeur Full Stack', date: 'Novembre 2024 - Novembre 2025 · La Havane, Cuba',
                    li1: 'Développement d\'un système complet de gestion de salles de sport.',
                    li2: 'Moteur de réservation avec disponibilité en temps réel.',
                    li3: 'Système de notifications automatiques par e-mail.',
                    li4: 'Modules financiers, calcul automatique des salaires et rapports de revenus et dépenses.',
                    sub1: { title: 'Module de cafétéria — extension ultérieure', date: 'Avril 2026 · contrat freelance ponctuel', li1: 'Gestion des stocks, produits préparés, menus, commandes et reçus.' }
                },
                item4: {
                    role: 'Développeur Full Stack Freelance', company: 'Projets indépendants', date: 'Mai 2024 - Novembre 2024',
                    sub1: { country: '(Pologne)', li1: "Plateforme pour agence de voyages avec catalogue automatisé, passerelle de paiement, facturation et automatisation des e-mails." },
                    sub2: { li1: 'Système logistique pour le transport : gestion des véhicules et chauffeurs, calcul des trajets et facturation automatique.' },
                    sub3: { li1: 'Plateforme de transport et tourisme avec système de réservation et automatisation du flux de clients.' },
                    sub4: { li1: "Plateforme d'entreprise pour les services d'importation et d'exportation entre le Chili et Cuba." }
                },
                item5: {
                    date: 'Mai 2023 - Mars 2024',
                    li1: "Développement du cœur administratif d'une plateforme de livraison du dernier kilomètre.",
                    li2: 'Système de rôles et permissions.',
                    li3: 'Gestion opérationnelle des coursiers et outils administratifs.'
                },
                item6: {
                    role: 'Développeur Full Stack', date: 'Avril 2022 - Septembre 2023',
                    li1: "Développement et maintenance d'une plateforme d'expédition internationale.",
                    li2: 'Système pour clients grossistes avec gestion du solde, recharges et historique des commandes.',
                    li3: 'Optimisation des performances via Cloudflare.'
                },
                item7: {
                    role: 'Spécialiste en Utilisation Rationnelle des Ressources', date: 'Octobre 2022 - Octobre 2024',
                    li1: 'Contrôle national des ressources énergétiques et optimisation de la consommation.',
                    li2: 'Analyse statistique et élaboration de rapports.',
                    li3: "Développement de stratégies d'efficacité énergétique."
                },
                item8: {
                    role: 'Analyste Agro-Industriel A', date: 'Octobre 2017 - Octobre 2022',
                    li1: 'Élaboration de rapports nationaux et soutien à la prise de décision.',
                    li2: 'Développement de systèmes de contrôle du transport.',
                    li3: 'Gestion des conteneurs, équipements et chauffeurs, et traitement des incidents.'
                },
                item9: {
                    role: 'Analyste Agro-Industriel B', date: 'Décembre 2016 - Octobre 2017',
                    li1: 'Élaboration de rapports commerciaux et analyse statistique.',
                    li2: 'Soutien à la prise de décision et optimisation des processus commerciaux.'
                }
            },
            projects: {
                eyebrow: 'Portfolio', title: 'Projets phares',
                item1: { desc: "Réservations d'excursions et de transferts dans les Caraïbes : devis par distance et par heure, gestion de la flotte et des chauffeurs, facturation et bons en PDF." },
                item2: { desc: "E-commerce de produits alimentaires avec Stripe Checkout, PayPal, Zelle et paiement à la livraison, webhooks idempotents et module d'expédition par municipalité.", tag4: 'MVC + Services' },
                item3: { desc: "Envoi de produits à Cuba depuis l'étranger : panier persistant, paiement géolocalisé, paiements Clip et Zelle avec confirmation par webhook et panneau AdminLTE." },
                item4: { link: 'E-commerce pharmaceutique', desc: "Plateforme de vente de produits pharmaceutiques avec inscription des clients, commandes, abonnements, paiements automatisés avec Clip et tableaux de bord analytiques." },
                item5: { desc: 'Système complet pour salles de sport : réservations avec disponibilité en temps réel, notifications par e-mail, modules financiers, salaires et module de cafétéria.' },
                item6: { desc: "Plateforme d'expédition internationale avec sous-système pour clients grossistes : gestion du solde, recharges, historique des commandes et optimisation avec Cloudflare." },
                item7: { desc: "Cœur administratif pour une plateforme de livraison du dernier kilomètre : rôles et permissions, gestion opérationnelle des coursiers et outils internes." },
                item8: { desc: "Plateforme pour agence de voyages en Pologne avec catalogue automatisé, passerelle de paiement, facturation et automatisation des e-mails." },
                item9: { desc: "Plateforme d'entreprise pour la gestion des services d'importation et d'exportation entre le Chili et Cuba." }
            },
            education: {
                eyebrow: 'Formation', title: 'Formation et Langues',
                item1: { title: 'Génie Informatique' },
                item2: { title: 'DELF B1 — Français', place: 'Alliance Française de La Havane' },
                item3: { title: 'Langues', place: 'Espagnol (natif) · Anglais (B1) · Français (DELF B1)' }
            },
            footer: {
                role: 'Développeur Full Stack spécialisé en Laravel · La Havane, Cuba',
                copyright: '© 2026 David Cruz López. Tous droits réservés.'
            }
        }
    };

    function getValue(obj, path) {
        var parts = path.split('.');
        var cur = obj;
        for (var i = 0; i < parts.length; i++) {
            if (cur == null) return undefined;
            cur = cur[parts[i]];
        }
        return cur;
    }

    function applyLanguage(lang) {
        if (!translations[lang]) lang = DEFAULT_LANG;
        var dict = translations[lang];

        document.documentElement.lang = lang;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var value = getValue(dict, el.getAttribute('data-i18n'));
            if (typeof value === 'string') el.textContent = value;
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var value = getValue(dict, el.getAttribute('data-i18n-html'));
            if (typeof value === 'string') el.innerHTML = value;
        });

        document.querySelectorAll('[data-i18n-attr-content]').forEach(function (el) {
            var value = getValue(dict, el.getAttribute('data-i18n-attr-content'));
            if (typeof value === 'string') el.setAttribute('content', value);
        });

        document.querySelectorAll('[data-i18n-attr-aria-label]').forEach(function (el) {
            var value = getValue(dict, el.getAttribute('data-i18n-attr-aria-label'));
            if (typeof value === 'string') el.setAttribute('aria-label', value);
        });

        // Enlaces al CV en PDF: cambia el sufijo _xx.pdf según el idioma
        document.querySelectorAll('[data-cv-pdf]').forEach(function (el) {
            el.setAttribute('href', el.getAttribute('href').replace(/_[a-z]{2}\.pdf$/, '_' + lang + '.pdf'));
        });

        document.querySelectorAll('.lang-option').forEach(function (opt) {
            opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
        });

        var label = document.getElementById('currentLangLabel');
        if (label) label.textContent = lang.toUpperCase();

        window.CV_I18N.currentLang = lang;

        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* localStorage no disponible */ }

        document.dispatchEvent(new CustomEvent('cv:langchange', { detail: { lang: lang } }));
    }

    function detectInitialLang() {
        try {
            var stored = localStorage.getItem(STORAGE_KEY);
            if (stored && translations[stored]) return stored;
        } catch (e) { /* localStorage no disponible */ }
        return DEFAULT_LANG;
    }

    window.CV_I18N = {
        translations: translations,
        currentLang: DEFAULT_LANG,
        t: function (path) { return getValue(translations[window.CV_I18N.currentLang], path); },
        setLanguage: applyLanguage
    };

    document.addEventListener('DOMContentLoaded', function () {
        applyLanguage(detectInitialLang());

        document.querySelectorAll('.lang-option').forEach(function (opt) {
            opt.addEventListener('click', function (e) {
                e.preventDefault();
                applyLanguage(opt.getAttribute('data-lang'));
            });
        });
    });
})();
