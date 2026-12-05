/* ============================================================
   PORTFOLIO — traduction FR/EN + comportements partagés
   Chargé par index.html ET par les pages détail (projet-*.html)
   ============================================================ */

document.documentElement.classList.add("js");

const I18N = {
  fr: {
    "meta.title": "Sametone MBANI — Designer graphique",
    "nav.home": "Accueil",
    "nav.skip": "Aller au contenu",
    "nav.work": "Réalisations",
    "nav.services": "Services",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "nav.theme": "Changer de thème",
    "section.work": "01 — Réalisations",
    "section.about": "03 — À propos",
    "section.services": "02 — Services",
    "section.book": "06 — Réserver",
    "section.contact": "04 — Contact",
    "hero.kicker": "Designer graphique",
    "hero.tagline": "Affiches publicitaires & visuels qui captent le regard.",
    "hero.cta": "Voir les réalisations",
    "work.title": "Réalisations",
    "work.subtitle": "Une sélection d'affiches réalisées pour des clients et des projets personnels.",
    "filter.all": "Tous",
    "filter.campaign": "Campagnes",
    "filter.event": "Événementiel",
    "filter.culture": "Culture",
    "about.title": "À propos",
    "about.p1": "Le design graphique est pour moi bien plus qu’un métier : c’est une passion vivante, et je prends un vrai plaisir à transformer de simples idées en créations visuelles fortes.",
    "about.p2": "Designer et enseignant, j’ai développé un regard attentif qui allie maîtrise de l’image et sensibilité humaine pour toucher juste. Aujourd’hui, je mets cette énergie au service de la promotion visuelle et de l’affiche d’impact : propulser un événement, révéler un produit ou porter un message avec une signature graphique nette, percutante et durable.",
    "skills.title": "Compétences",
    "skills.soft": "Logiciels",
    "skills.softList": "Adobe Photoshop, Adobe Illustrator, CapCut",
    "skills.qual": "Qualités",
    "skills.qualList": "Sens du détail, écoute et rigueur, créativité",
    "contact.title": "Contact",
    "contact.direct": "Ou contactez-moi directement",
    "contact.text": "Vous avez un projet d'affiche, de campagne ou d'identité ? Écrivez-moi, je réponds rapidement.",
    "contact.whatsapp": "WhatsApp",
    "contact.vcard": "Ajouter mes contacts",
    "footer.rights": "Tous droits réservés.",
    "footer.legal": "Mentions légales",
    "footer.privacy": "Confidentialité",
    "gallery.empty": "Aucune affiche dans cette catégorie pour le moment.",
    "category.campaign": "Campagne",
    "category.event": "Événementiel",
    "category.culture": "Culture",
    "lightbox.placeholder": "Affiche",
    "project.view": "Voir le projet",
    "project.backGallery": "Retour à la galerie",
    "project.brief": "Le défi",
    "project.idea": "L'idée",
    "project.result": "Le résultat",
    "project.details": "Détails",
    "project.clientLabel": "Client",
    "project.yearLabel": "Année",
    "project.deliverables": "Livrables",
    "project.tools": "Outils",
    "project.other": "Voir aussi",
    "project.prev": "Projet précédent",
    "project.next": "Projet suivant",
    "services.title": "Services & tarifs",
    "services.subtitle": "Des prestations claires, du brief à la livraison du fichier prêt à imprimer. Devis gratuit sous 24 h.",
    "services.note": "Tarifs indicatifs, ajustables selon la complexité du projet. Le devis est gratuit et sans engagement.",
    "services.print": "Télécharger le portfolio (PDF)",
    "service.cta": "Demander un devis",
    "service.1.name": "Affiche publicitaire",
    "service.1.desc": "Une affiche qui attire le regard et fait passer votre message : format 4×3 ou 2×3, fichiers CMJN 300 dpi prêts pour l'imprimeur.",
    "service.1.price": "À partir de 7 500 FCFA",
    "service.1.in1": "1 concept + 2 allers-retours de correction",
    "service.1.in2": "Fichier print CMJN + version basse résolution",
    "service.2.name": "Campagne & affichage",
    "service.2.desc": "Une série cohérente de visuels pour une campagne : affiches 4×3, panneau 600×400 m, kakémonos et déclinaisons pour les réseaux.",
    "service.2.price": "Sur devis",
    "service.2.in1": "Concept graphique et direction artistique",
    "service.2.in2": "Déclinaisons pour chaque format",
    "service.3.name": "Identité visuelle",
    "service.3.desc": "Logotype, palette, typographies et règles d'usage : une identité cohérente qui tient sur une affiche comme sur un écran de téléphone.",
    "service.3.price": "Sur devis",
    "service.3.in1": "Logotype + déclinaisons",
    "service.3.in2": "Charte graphique simple et claire",
    "service.4.name": "Pack social media",
    "service.4.desc": "Des templates prêts à publier pour vos réseaux : posts carrés, stories, bannières et encadrés, aux couleurs de votre marque.",
    "service.4.price": "À partir de 25 000 FCFA",
    "service.4.in1": "10 templates éditables (Figma / Canva)",
    "service.4.in2": "Guide d'utilisation",
    "form.name": "Nom",
    "form.email": "E-mail",
    "form.phone": "Téléphone / WhatsApp",
    "form.type": "Type de projet",
    "form.message": "Votre message",
    "form.submit": "Envoyer la demande",
    "form.sending": "Envoi en cours…",
    "form.success": "Merci ! Votre demande a bien été envoyée. Je vous réponds sous 24 h.",
    "form.error": "L'envoi a échoué. Écrivez-moi directement à sametonembani@gmail.com ou sur WhatsApp.",
    "nav.book": "Réserver",
    "final.title": "Réservons votre projet",
    "final.text": "30 minutes d'appel ou de visio pour cadrer votre besoin, recevoir un devis et fixer les délais. Je confirme votre créneau sous 24 h.",
    "final.formTitle": "Ou écrivez-moi directement",
    "term.1": "Première maquette sous 48 h",
    "term.2": "Deux retouches incluses",
    "term.3": "Acompte 50 % à la commande",
    "term.4": "Airtel Money / MTN Money acceptés",
    "badge.1": "Direction Artistique",
    "badge.2": "Print & Identité",
    "portrait.alt": "Portrait de Sametone Mbani, designer graphique",
    "steps.title": "Comment ça se passe",
    "step.1.t": "Brief",
    "step.1.d": "On cadre le besoin par téléphone ou sur WhatsApp : message, cible, format, délais.",
    "step.2.t": "Première maquette",
    "step.2.d": "Sous 48 h, vous recevez une proposition visuelle et le devis final.",
    "step.3.t": "Retouches",
    "step.3.d": "Deux allers-retours inclus pour ajuster textes, couleurs et formats.",
    "step.4.t": "Fichiers livrés",
    "step.4.d": "Fichiers prêts à imprimer (CMJN, 300 dpi) et versions web pour les réseaux.",
    "section.quotes": "04 — Témoignages",
    "section.faq": "05 — FAQ",
    "faq.title": "Questions fréquentes",
    "faq.sub": "Les réponses aux questions qu'on me pose le plus souvent. Une autre question ? Écrivez-moi.",
    "faq.q1": "Combien coûte une affiche ?",
    "faq.a1": "À partir de 7 500 FCFA pour une affiche publicitaire, selon le format et la complexité. Les packs (affiche + déclinaisons, campagne complète, identité) sont détaillés dans la section Services. Le devis est gratuit et sans engagement, sous 24 h.",
    "faq.q2": "Quels sont les délais ?",
    "faq.a2": "Première maquette sous 48 h après le brief. La livraison finale arrive en général 2 à 5 jours ouvrés après validation, selon le projet. En cas d'urgence, l'option « 48 h » permet d'accélérer (+30 %).",
    "faq.q3": "Comment se passent les retouches ?",
    "faq.a3": "Deux allers-retours de corrections sont inclus dans chaque prestation : textes, couleurs, composition, formats. Au-delà, chaque nouveau tour de corrections est facturé au temps passé, annoncé à l'avance.",
    "faq.q4": "Quels fichiers vais-je recevoir ?",
    "faq.a4": "Pour l'impression : un fichier CMJN 300 dpi prêt pour l'imprimeur. Pour le web et les réseaux : des versions JPG/PNG adaptées à chaque plateforme. Les fichiers sources (PSD/AI) sont disponibles en option (+5 000 FCFA).",
    "faq.q5": "Quels moyens de paiement acceptez-vous ?",
    "faq.a5": "Airtel Money, MTN Money et virement. Un acompte de 50 % est demandé à la commande, le solde à la livraison des fichiers finaux. Un reçu vous est envoyé pour chaque paiement.",
    "faq.q6": "Travaillez-vous en dehors de Brazzaville ?",
    "faq.a6": "Oui. Tout se fait à distance : le brief par téléphone ou WhatsApp, les maquettes par e-mail, les fichiers livrés en téléchargement. Je travaille avec des clients partout, en français comme en anglais.",
    "quotes.title": "Ils m'ont fait confiance",
    "quotes.sub": "Trois retours de clients : affiches de lancement, dépliant et identité d'événement.",
    "quote.1": "Un travail d'une grande précision du début à la fin. Les affiches et les supports visuels de notre lancement ont immédiatement capté l'attention de notre audience. Délais respectés et écoute irréprochable.",
    "quote.1.by": "Yann — Fondateur, ECOM IMPACT",
    "quote.2": "Très satisfait de notre dépliant trois volets et de nos visuels promotionnels. Le rendu est clair, moderne et parfaitement prêt pour l'impression. Un vrai sens du détail et du professionnalisme.",
    "quote.2.by": "Direction — Garage TYG",
    "quote.3": "Une direction artistique percutante pour toute l'identité visuelle de notre événement, des affiches jusqu'aux billets. Le résultat a largement dépassé nos attentes et donné une image très pro au festival.",
    "quote.3.by": "Comité d'organisation — Festival Dernier Virage",
    "wa.tip": "Discuter sur WhatsApp",
    "footer.contact": "Contact",
    "footer.faq": "FAQ",
    "pack.1.name": "Affiche publicitaire",
    "pack.1.desc": "Une affiche pensée pour être vue de loin : format 4×3 ou 2×3, fichier CMJN 300 dpi prêt pour l'imprimeur.",
    "pack.1.price": "7 500",
    "pack.1.unit": "FCFA / affiche",
    "pack.1.in1": "1 concept + 2 allers-retours",
    "pack.1.in2": "Fichier print CMJN + version web",
    "pack.2.name": "Affiche + déclinaisons",
    "pack.2.desc": "L'affiche et ses versions réseaux, prêtes à publier le même jour.",
    "pack.2.price": "12 000",
    "pack.2.unit": "FCFA",
    "pack.2.badge": "Le plus demandé",
    "pack.2.in1": "3 formats réseaux (carré, story, bannière)",
    "pack.2.in2": "Déclinaison des textes (court / long)",
    "pack.3.name": "Campagne complète",
    "pack.3.desc": "Une série cohérente pour toute la campagne : affichage, réseaux et bannière.",
    "pack.3.price": "20 000",
    "pack.3.unit": "FCFA",
    "pack.3.in1": "1 affiche + 3 déclinaisons + bannière",
    "pack.3.in2": "Direction artistique et cohérence des supports",
    "pack.4.name": "Pack social media",
    "pack.4.desc": "10 templates éditables aux couleurs de votre marque, prêts à publier.",
    "pack.4.price": "25 000",
    "pack.4.unit": "FCFA",
    "pack.4.in1": "10 templates éditables (Figma / Canva)",
    "pack.4.in2": "Guide d'utilisation",
    "pack.5.name": "Identité visuelle",
    "pack.5.desc": "Logotype, palette, typographies et règles d'usage : une identité qui tient sur tous les supports.",
    "pack.5.price": "45 000",
    "pack.5.unit": "FCFA",
    "pack.5.in1": "Logotype + déclinaisons",
    "pack.5.in2": "Mini-charte graphique (PDF)",
    "pricing.tag": "Tarifs",
    "pricing.note": "Prix en francs CFA, par projet. Devis gratuit et sans engagement sous 24 h.",
    "q.kicker": "Estimation express",
    "q.title": "Calculez votre devis en 10 secondes",
    "q.pack": "Prestation",
    "q.opts": "Options",
    "q.total": "Total estimé",
    "q.currency": "FCFA",
    "q.urgent": "Urgence 48 h (+30 %)",
    "q.english": "Version anglaise (+3 000 FCFA)",
    "q.source": "Fichiers sources (+5 000 FCFA)",
    "q.cta": "Recevoir ce devis sur WhatsApp",
    "q.note": "Estimation indicative — devis final gratuit sous 24 h.",
    "pricing.book": "Réserver un créneau",
    "pricing.quote": "Demander un devis",
    "extra.1": "Urgence 48 h +30 %",
    "extra.2": "Version anglaise +3 000 FCFA",
    "extra.3": "Fichiers sources +5 000 FCFA",
    "extra.4": "Impression : devis imprimeur",
    "book.band.title": "Parlons de votre projet",
    "book.band.text": "30 minutes d'appel ou de visio pour cadrer votre besoin, recevoir un devis et fixer les délais. Choisissez un créneau, je confirme sous 24 h.",
    "book.band.cta": "Choisir un créneau",
    "book.band.wa": "Ou écrire sur WhatsApp",
    "bk.title": "Réserver un créneau",
    "bk.lead": "30 minutes pour parler de votre projet — appel, WhatsApp ou visio. Je confirme le créneau sous 24 h.",
    "bk.step1": "01 — Prestation",
    "bk.step2": "02 — Jour",
    "bk.step3": "03 — Heure",
    "bk.step4": "04 — Vos coordonnées",
    "bk.packs.label": "Je souhaite",
    "bk.days.label": "Jour",
    "bk.times.label": "Heure",
    "bk.name.label": "Nom",
    "bk.contact.label": "WhatsApp ou e-mail",
    "bk.message.label": "Précisions (format, deadline, budget…)",
    "bk.submit": "Confirmer le rendez-vous",
    "bk.summary": "Votre créneau",
    "bk.none": "Choisissez un jour et une heure.",
    "bk.wa": "Confirmer sur WhatsApp",
    "bk.ok": "C'est noté ! Votre demande de rendez-vous est envoyée. Je confirme sous 24 h.",
    "bk.fail": "Envoi impossible depuis cette page. Envoyez votre demande sur WhatsApp, elle est déjà pré-remplie.",
    "bk.hint": "Les créneaux sont en heure de Brazzaville (GMT+1).",
    "bk.teaser": "Hésitez encore ? Jetez un œil à mes réalisations",
    "bk.teaserSub": "10 affiches de campagne, événements et culture — cliquez pour voir la galerie",
  },
  en: {
    "meta.title": "Sametone MBANI — Graphic Designer",
    "nav.home": "Home",
    "nav.skip": "Skip to content",
    "nav.work": "Selected work",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.theme": "Switch theme",
    "section.work": "01 — Selected work",
    "section.about": "03 — About",
    "section.services": "02 — Services",
    "section.book": "06 — Book a slot",
    "section.contact": "04 — Contact",
    "hero.kicker": "Graphic designer",
    "hero.tagline": "Advertising posters & visuals that catch the eye.",
    "hero.cta": "View selected work",
    "work.title": "Selected work",
    "work.subtitle": "A selection of posters made for clients and personal projects.",
    "filter.all": "All",
    "filter.campaign": "Campaigns",
    "filter.event": "Events",
    "filter.culture": "Culture",
    "about.title": "About",
    "about.p1": "Graphic design means far more than a job to me: it is a living passion, and I genuinely enjoy turning simple ideas into strong visual work.",
    "about.p2": "A designer and a teacher, I have developed an attentive eye that combines command of the image with human sensitivity to hit the right note. Today I put that energy at the service of visual promotion and high-impact posters: propelling an event, revealing a product or carrying a message with a sharp, striking and lasting graphic signature.",
    "skills.title": "Skills",
    "skills.soft": "Software",
    "skills.softList": "Adobe Photoshop, Adobe Illustrator, CapCut",
    "skills.qual": "Strengths",
    "skills.qualList": "Eye for detail, listening and rigour, creativity",
    "contact.title": "Contact",
    "contact.direct": "Or reach me directly",
    "contact.text": "Got a poster, campaign or identity project? Get in touch — I reply fast.",
    "contact.whatsapp": "WhatsApp",
    "contact.vcard": "Save my contact",
    "footer.rights": "All rights reserved.",
    "footer.legal": "Legal notice",
    "footer.privacy": "Privacy",
    "gallery.empty": "No posters in this category yet.",
    "category.campaign": "Campaign",
    "category.event": "Event",
    "category.culture": "Culture",
    "lightbox.placeholder": "Poster",
    "project.view": "View project",
    "project.backGallery": "Back to gallery",
    "project.brief": "The challenge",
    "project.idea": "The idea",
    "project.result": "The result",
    "project.details": "Details",
    "project.clientLabel": "Client",
    "project.yearLabel": "Year",
    "project.deliverables": "Deliverables",
    "project.tools": "Tools",
    "project.other": "See also",
    "project.prev": "Previous project",
    "project.next": "Next project",
    "services.title": "Services & pricing",
    "services.subtitle": "Clear deliverables, from brief to print-ready files. Free quote within 24 h.",
    "services.note": "Indicative prices, adjusted to the complexity of the project. Quotes are free and with no commitment.",
    "services.print": "Download portfolio (PDF)",
    "service.cta": "Request a quote",
    "service.1.name": "Advertising poster",
    "service.1.desc": "A poster that catches the eye and gets your message across: 4×3 or 2×3 format, CMYK 300 dpi files ready for the printer.",
    "service.1.price": "From 7,500 XAF",
    "service.1.in1": "1 concept + 2 rounds of revisions",
    "service.1.in2": "CMYK print file + low-resolution version",
    "service.2.name": "Campaign & outdoor advertising",
    "service.2.desc": "A consistent set of visuals for a campaign: 4×3 posters, 600×400 cm panels, kakémonos and social media adaptations.",
    "service.2.price": "On quote",
    "service.2.in1": "Graphic concept and art direction",
    "service.2.in2": "Adaptations for every format",
    "service.3.name": "Visual identity",
    "service.3.desc": "Logo, colour palette, typography and usage rules: a coherent identity that holds on a poster as well as on a phone screen.",
    "service.3.price": "On quote",
    "service.3.in1": "Logo + adaptations",
    "service.3.in2": "Clear and simple brand guidelines",
    "service.4.name": "Social media pack",
    "service.4.desc": "Ready-to-publish templates for your social media: square posts, stories, banners and frames, in your brand colours.",
    "service.4.price": "From 25,000 XAF",
    "service.4.in1": "10 editable templates (Figma / Canva)",
    "service.4.in2": "User guide included",
    "form.name": "Name",
    "form.email": "Email",
    "form.phone": "Phone / WhatsApp",
    "form.type": "Project type",
    "form.message": "Your message",
    "form.submit": "Send request",
    "form.sending": "Sending…",
    "form.success": "Thank you! Your request has been sent. I reply within 24 h.",
    "form.error": "Sending failed. Email me directly at sametonembani@gmail.com or message me on WhatsApp.",
    "nav.book": "Book a slot",
    "final.title": "Let's plan your project",
    "final.text": "A 30-minute call or video chat to scope your needs, get a quote and set deadlines. I confirm your slot within 24 hours.",
    "final.formTitle": "Or write to me directly",
    "term.1": "First draft within 48 h",
    "term.2": "Two rounds of changes included",
    "term.3": "50% deposit on order",
    "term.4": "Airtel Money / MTN Money accepted",
    "badge.1": "Art Direction",
    "badge.2": "Print & Identity",
    "portrait.alt": "Portrait of Sametone Mbani, graphic designer",
    "steps.title": "How it works",
    "step.1.t": "Brief",
    "step.1.d": "We define the need by phone or WhatsApp: message, audience, format, deadlines.",
    "step.2.t": "First draft",
    "step.2.d": "Within 48 h you get a visual proposal and the final quote.",
    "step.3.t": "Revisions",
    "step.3.d": "Two rounds included to adjust copy, colours and formats.",
    "step.4.t": "Files delivered",
    "step.4.d": "Print-ready files (CMYK, 300 dpi) and web versions for social.",
    "section.quotes": "04 — Testimonials",
    "section.faq": "05 — FAQ",
    "faq.title": "Frequently asked questions",
    "faq.sub": "Answers to the questions I get asked most. Something else on your mind? Write to me.",
    "faq.q1": "How much does a poster cost?",
    "faq.a1": "From 7,500 XAF for an advertising poster, depending on format and complexity. The packs (poster + adaptations, full campaign, identity) are detailed in the Services section. Quotes are free, with no commitment, within 24 h.",
    "faq.q2": "What are the deadlines?",
    "faq.a2": "First draft within 48 h of the brief. Final delivery usually lands 2 to 5 business days after approval, depending on the project. In a rush, the “48 h” option speeds things up (+30%).",
    "faq.q3": "How do revisions work?",
    "faq.a3": "Two rounds of corrections are included in every project: copy, colours, layout, formats. Beyond that, each new round is billed at an hourly rate, announced in advance.",
    "faq.q4": "Which files will I receive?",
    "faq.a4": "For print: a 300 dpi CMYK file ready for the printer. For web and social media: JPG/PNG versions sized for each platform. Source files (PSD/AI) are available as an option (+5,000 XAF).",
    "faq.q5": "Which payment methods do you accept?",
    "faq.a5": "Airtel Money, MTN Money and bank transfer. A 50% deposit is due on order, the balance on delivery of the final files. A receipt is sent for every payment.",
    "faq.q6": "Do you work outside Brazzaville?",
    "faq.a6": "Yes. Everything happens remotely: the brief by phone or WhatsApp, drafts by email, files delivered as downloads. I work with clients anywhere, in French and in English.",
    "quotes.title": "Clients who trusted me",
    "quotes.sub": "Three client reviews: launch posters, a leaflet and an event identity.",
    "quote.1": "A remarkably precise job from start to finish. The posters and visual materials for our launch immediately caught our audience's attention. Deadlines met and outstanding listening.",
    "quote.1.by": "Yann — Founder, ECOM IMPACT",
    "quote.2": "Very satisfied with our three-panel leaflet and our promotional visuals. The result is clear, modern and perfectly print-ready. A real eye for detail and true professionalism.",
    "quote.2.by": "Management — Garage TYG",
    "quote.3": "A striking art direction for the entire visual identity of our event, from posters to tickets. The result far exceeded our expectations and gave the festival a very professional image.",
    "quote.3.by": "Organising committee — Festival Dernier Virage",
    "wa.tip": "Chat on WhatsApp",
    "footer.contact": "Contact",
    "footer.faq": "FAQ",
    "pack.1.name": "Advertising poster",
    "pack.1.desc": "A poster made to be seen from afar: 4×3 or 2×3 format, 300 dpi CMYK file ready for the printer.",
    "pack.1.price": "7,500",
    "pack.1.unit": "XAF / poster",
    "pack.1.in1": "1 concept + 2 rounds of changes",
    "pack.1.in2": "CMYK print file + web version",
    "pack.2.name": "Poster + adaptations",
    "pack.2.desc": "The poster and its social versions, ready to publish the same day.",
    "pack.2.price": "12,000",
    "pack.2.unit": "XAF",
    "pack.2.badge": "Most requested",
    "pack.2.in1": "3 social formats (square, story, banner)",
    "pack.2.in2": "Short and long copy versions",
    "pack.3.name": "Full campaign",
    "pack.3.desc": "A consistent set of visuals for the whole campaign: outdoor, social and banner.",
    "pack.3.price": "20,000",
    "pack.3.unit": "XAF",
    "pack.3.in1": "1 poster + 3 adaptations + banner",
    "pack.3.in2": "Art direction and cross-media consistency",
    "pack.4.name": "Social media pack",
    "pack.4.desc": "10 editable templates in your brand colours, ready to publish.",
    "pack.4.price": "25,000",
    "pack.4.unit": "XAF",
    "pack.4.in1": "10 editable templates (Figma / Canva)",
    "pack.4.in2": "User guide",
    "pack.5.name": "Visual identity",
    "pack.5.desc": "Logo, palette, typography and usage rules: an identity that holds on every medium.",
    "pack.5.price": "45,000",
    "pack.5.unit": "XAF",
    "pack.5.in1": "Logo + adaptations",
    "pack.5.in2": "Mini brand guide (PDF)",
    "pricing.tag": "Pricing",
    "pricing.note": "Prices in CFA francs, per project. Free, no-commitment quote within 24 h.",
    "q.kicker": "Instant estimate",
    "q.title": "Work out your quote in 10 seconds",
    "q.pack": "Service",
    "q.opts": "Options",
    "q.total": "Estimated total",
    "q.currency": "FCFA",
    "q.urgent": "48 h rush (+30%)",
    "q.english": "English version (+3,000 FCFA)",
    "q.source": "Source files (+5,000 FCFA)",
    "q.cta": "Get this quote on WhatsApp",
    "q.note": "Indicative estimate — final free quote within 24 h.",
    "pricing.book": "Book a slot",
    "pricing.quote": "Request a quote",
    "extra.1": "48 h rush +30%",
    "extra.2": "English version +3,000 XAF",
    "extra.3": "Source files +5,000 XAF",
    "extra.4": "Printing: printer quote",
    "book.band.title": "Let's talk about your project",
    "book.band.text": "A 30-minute call to frame your needs, get a quote and set the deadlines. Pick a slot, I confirm within 24 h.",
    "book.band.cta": "Pick a slot",
    "book.band.wa": "Or message me on WhatsApp",
    "bk.title": "Book a slot",
    "bk.lead": "30 minutes to talk about your project — call, WhatsApp or video. I confirm the slot within 24 h.",
    "bk.step1": "01 — Service",
    "bk.step2": "02 — Day",
    "bk.step3": "03 — Time",
    "bk.step4": "04 — Your details",
    "bk.packs.label": "I would like",
    "bk.days.label": "Day",
    "bk.times.label": "Time",
    "bk.name.label": "Name",
    "bk.contact.label": "WhatsApp or email",
    "bk.message.label": "Details (format, deadline, budget…)",
    "bk.submit": "Confirm the appointment",
    "bk.summary": "Your slot",
    "bk.none": "Pick a day and a time.",
    "bk.wa": "Confirm on WhatsApp",
    "bk.ok": "Noted! Your booking request has been sent. I confirm within 24 h.",
    "bk.fail": "Could not send from this page. Send your request on WhatsApp — it is already pre-filled.",
    "bk.hint": "Times are in Brazzaville time (GMT+1).",
    "bk.teaser": "Still deciding? Take a look at my work",
    "bk.teaserSub": "10 posters for campaigns, events and culture — click to see the gallery",
  },
};

let lang = localStorage.getItem("portfolio-lang")
  || ((navigator.language || "fr").startsWith("en") ? "en" : "fr");

/* Permet de forcer la langue par URL (?lang=fr ou ?lang=en) —
   utilisé par les balises hreflang pour le référencement. */
(() => {
  const param = new URLSearchParams(location.search).get("lang");
  if (param === "fr" || param === "en") {
    lang = param;
    localStorage.setItem("portfolio-lang", lang);
  }
})();

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.fr[key] || key;
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.setAttribute("alt", t(el.dataset.i18nAlt));
  });
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

/* --- Menu mobile --- */
function initMenu() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  if (!nav || !burger) return;
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll(".nav__links a").forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("is-open"))
  );
}

/* --- Animations au scroll --- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );
  items.forEach((el) => observer.observe(el));
}

/* --- Thème clair / sombre --- */
const THEME_KEY = "portfolio-theme";

function systemTheme() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function currentTheme() {
  return document.documentElement.dataset.theme || systemTheme();
}

/* theme: "dark" | "light" | null (suit le système) — undefined : ne rien changer */
function applyTheme(theme) {
  if (theme !== undefined) {
    if (theme) {
      document.documentElement.dataset.theme = theme;
    } else {
      delete document.documentElement.dataset.theme;
    }
  }
  const btn = document.getElementById("themeToggle");
  if (btn) {
    const dark = currentTheme() === "dark";
    btn.textContent = dark ? "☀" : "☾";
    btn.setAttribute("aria-label", (I18N[lang]["nav.theme"] || "Thème") + (dark ? " : clair" : " : sombre"));
    btn.setAttribute("aria-pressed", String(dark));
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = currentTheme() === "dark" ? "#0d0d0f" : "#fafafa";
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved === "dark" || saved === "light" ? saved : null);

  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!localStorage.getItem(THEME_KEY)) applyTheme(null);
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }
}

/* --- Lien de navigation actif (page d'accueil) --- */
function initActiveNav() {
  const links = Array.from(document.querySelectorAll('.nav__links a[href^="#"]'));
  if (!links.length || !("IntersectionObserver" in window)) return;
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length) return;

  const setActive = (id) => {
    links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
  };
  setActive(sections[0].id);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
  );
  sections.forEach((s) => observer.observe(s));
}

/* --- Initialisation --- */
function initLangToggle() {
  const btn = document.getElementById("langToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    localStorage.setItem("portfolio-lang", lang);
    applyLang();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  applyLang();
  initLangToggle();
  initMenu();
  initReveal();
  initActiveNav();
});

document.addEventListener("langchange", () => applyTheme());