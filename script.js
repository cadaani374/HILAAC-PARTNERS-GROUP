/* ==========================================================================
   HILAAC PARTNERS GROUP — Site Configuration, Bilingual (EN/SO) & Interactivity
   Update SITE_CONFIG below with your real email, phone, WhatsApp & socials.
   ========================================================================== */

const SITE_CONFIG = {
  companyName: "Hilaac Partners Group",
  location: "Mogadishu, Somalia",
  email: "abdikhanisaleban@gmail.com",
  phoneDisplay: "+252 68 372 2500",
  phoneRaw: "+252683722500",
  whatsappNumber: "252683722500", // digits only, country code included
  socials: {
    // Paste your real profile links below (leave "" until ready)
    linkedin: "", // e.g. "https://www.linkedin.com/company/hilaac-partners-group"
    x: "", // e.g. "https://x.com/hilaacpartners"
    facebook: "https://www.facebook.com/abdikhani.salebanosman", // e.g. "https://www.facebook.com/hilaacpartners"
    instagram: "", // e.g. "https://www.instagram.com/hilaacpartners"
  },
};

/* ---------------- Service Dropdown Values (Canonical Keys) ---------------- */
const SERVICE_OPTION_VALUES = {
  1: "Construction & Infrastructure",
  2: "Procurement & Supply",
  3: "Institutional & Strategic Development",
  4: "IT & Digital Transformation",
  5: "Project Management & Implementation",
  6: "Facilities Management & Maintenance",
  7: "Training & Capacity Building",
  8: "Energy & Renewable Solutions",
  9: "Health, Education & Social Development",
  10: "Consultancy & Business Solutions",
};

/* ---------------- Complete English & Somali Translations ---------------- */
const TRANSLATIONS = {
  en: {
    page_title:
      "Hilaac Partners Group | Multi-Sector Project Development & Consultancy",
    skip_link: "Skip to main content",
    lang_label: "Language",
    location_display: "Mogadishu, Somalia",

    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_why: "Why Choose Us",
    nav_contact: "Contact",
    nav_cta: "Schedule Consultation",
    drawer_location:
      "Project Development \u2022 Engineering \u2022 Consultancy",

    hero_eyebrow: "Multi-Sector Project Development & Consultancy",
    hero_title:
      "Delivering Integrated Projects <em>That Create Lasting Value.</em>",
    hero_lead:
      "HILAAC PARTNERS GROUP supports government institutions, businesses and private clients across planning, engineering, procurement, implementation, operations and maintenance.",
    hero_cta_primary: "Explore Our Services",
    hero_cta_secondary: "Speak With an Advisor",

    pillar_1_val: "10",
    pillar_1_lbl: "Integrated Project & Consultancy Practices",
    pillar_2_val: "Public & Private",
    pillar_2_lbl: "Serving Institutions, Businesses & Communities",
    pillar_3_val: "End-to-End",
    pillar_3_lbl: "From Planning & Design to Operations & Maintenance",
    pillar_4_val: "Multi-Sector",
    pillar_4_lbl: "Practical Expertise Aligned With Sustainable Delivery",

    about_callout_kicker: "Our Name & Purpose",
    about_callout_text:
      "<strong>Hilaac</strong> represents a clear horizon &mdash; illuminating practical pathways for institutions, businesses and communities.",
    about_eyebrow: "About Hilaac Partners Group",
    about_title:
      "A Multi-Sector Partner for Projects That Create Lasting Value",
    about_lead:
      "Effective projects require more than isolated expertise \u2014 they demand coordinated planning, reliable delivery and accountable long-term support.",
    about_body:
      "<strong>HILAAC PARTNERS GROUP</strong> is a multi-sector project development, engineering, procurement and consultancy company serving government institutions, businesses and private clients. We support clients from project planning and design through procurement, implementation, operations and ongoing maintenance.",

    tab_mission: "Our Mission",
    tab_vision: "Our Vision",
    tab_values: "Core Values",
    mission_text:
      "To deliver practical, coordinated and reliable project solutions that strengthen institutions, support businesses and create measurable value for communities.",
    vision_text:
      "To be a trusted multi-sector partner recognized for professional delivery, sustainable development and integrated project solutions aligned with client goals.",
    values_list:
      "<li><strong>Integrity &amp; Discretion:</strong> Handling every mandate with confidentiality and ethical rigor.</li><li><strong>Institutional Rigor:</strong> Clear documentation, compliance accuracy, and disciplined follow-through.</li><li><strong>Partnership Mindset:</strong> Measuring our success by the lasting growth of every client we serve.</li>",
    about_cta_primary: "View Our 10 Practices",
    about_cta_secondary: "Arrange an Introductory Meeting",

    services_eyebrow: "Our Services",
    services_title: "Ten Core Practices.<br />One Coordinated Partner.",
    services_desc:
      "HILAAC PARTNERS GROUP delivers multi-sector solutions individually or as integrated end-to-end project packages.",

    filter_all: "All Services",
    filter_infrastructure: "Infrastructure",
    filter_development: "Development",
    filter_technology: "Technology & Operations",
    filter_consultancy: "Consultancy",

    btn_view_scope: "View Scope",
    btn_inquire: "Inquire",

    srv_1_tag: "Infrastructure",
    srv_1_title: "Construction & Infrastructure",
    srv_1_short: "Construction & Infrastructure",
    srv_1_desc:
      "Building construction, civil works, roads, utilities, engineering and infrastructure development.",

    srv_2_tag: "Procurement",
    srv_2_title: "Procurement & Supply",
    srv_2_short: "Procurement & Supply",
    srv_2_desc:
      "Sourcing and supply of equipment, materials, technology, machinery and institutional requirements.",

    srv_3_tag: "Institutional Development",
    srv_3_title: "Institutional & Strategic Development",
    srv_3_short: "Institutional & Strategic Development",
    srv_3_desc:
      "Organizational development, strategic planning, business improvement and institutional strengthening.",

    srv_4_tag: "Technology",
    srv_4_title: "IT & Digital Transformation",
    srv_4_short: "IT & Digital Transformation",
    srv_4_desc:
      "Software and information systems, digital platforms, automation and technology integration.",

    srv_5_tag: "Project Delivery",
    srv_5_title: "Project Management & Implementation",
    srv_5_short: "Project Management & Implementation",
    srv_5_desc:
      "Project planning, coordination, supervision, delivery management and performance monitoring.",

    srv_6_tag: "Operations",
    srv_6_title: "Facilities Management & Maintenance",
    srv_6_short: "Facilities Management & Maintenance",
    srv_6_desc:
      "Operation, maintenance and management of buildings, facilities, equipment and related services.",

    srv_7_tag: "Capacity Building",
    srv_7_title: "Training & Capacity Building",
    srv_7_short: "Training & Capacity Building",
    srv_7_desc:
      "Professional training, technical skills development and institutional capacity-building programmes.",

    srv_8_tag: "Energy",
    srv_8_title: "Energy & Renewable Solutions",
    srv_8_short: "Energy & Renewable Solutions",
    srv_8_desc:
      "Energy projects, renewable energy systems and related technical services.",
    srv_9_tag: "Social Development",
    srv_9_title: "Health, Education & Social Development",
    srv_9_short: "Health, Education & Social Development",
    srv_9_desc:
      "Project support and service solutions for health, education and community development initiatives.",
    srv_10_tag: "Consultancy",
    srv_10_title: "Consultancy & Business Solutions",
    srv_10_short: "Consultancy & Business Solutions",
    srv_10_desc:
      "Feasibility studies, technical and management consultancy, business support and PPP advisory.",

    services_note_text:
      "Need a customized combination of project, engineering, procurement and consultancy support?",
    services_note_link: "Request an integrated project package \u2192",

    why_eyebrow: "Why Choose Us",
    why_title: "Built for Decisions That Require Trust & Precision",
    why_lead:
      "Successful projects require practical expertise, dependable partnerships and coordinated delivery. HILAAC PARTNERS GROUP combines these strengths across every engagement.",
    why_caption_1: "Institutional Standards",
    why_caption_2: "Local Insight",

    why_1_title: "Multi-Sector Expertise",
    why_1_desc:
      "Practical experience across construction, procurement, technology, institutional development and project delivery.",
    why_2_title: "Single-Point Partner",
    why_2_desc:
      "Planning, engineering, procurement, implementation and maintenance coordinated through one accountable partner.",
    why_3_title: "Reliable Partnerships",
    why_3_desc:
      "Strong coordination among clients, contractors, suppliers, institutions and technical specialists.",
    why_4_title: "Professional Accountability",
    why_4_desc:
      "Clear documentation, transparent decision-making, disciplined reporting and responsible project controls.",
    why_5_title: "Sustainable Solutions",
    why_5_desc:
      "We align technical quality, commercial practicality and long-term operating needs with each client\u2019s goals.",
    why_6_title: "End-to-End Delivery",
    why_6_desc:
      "We remain engaged from planning and design through procurement, implementation and ongoing operations.",

    process_kicker: "How We Work",
    process_title: "A Clear, Structured Engagement Path",
    step_1_badge: "Step 01",
    step_1_title: "Discovery Consultation",
    step_1_desc:
      "We clarify your objectives, scope, stakeholders, timeline and project requirements.",
    step_2_badge: "Step 02",
    step_2_title: "Tailored Strategy",
    step_2_desc:
      "We develop a practical plan covering technical requirements, procurement, responsibilities and milestones.",
    step_3_badge: "Step 03",
    step_3_title: "Coordinated Execution",
    step_3_desc:
      "Our specialists coordinate engineering, supply, implementation, supervision and reporting.",
    step_4_badge: "Step 04",
    step_4_title: "Long-Term Growth",
    step_4_desc:
      "We monitor performance and provide operations, maintenance and ongoing advisory support.",

    cta_kicker: "Ready to Move Forward?",
    cta_title: "Let\u2019s Turn Your Next Project Objective Into Reality.",
    cta_desc:
      "Connect with HILAAC PARTNERS GROUP for a confidential consultation on project development, engineering, procurement or consultancy.",
    cta_primary: "Book a Consultation",
    cta_secondary: "Review All Services",

    contact_eyebrow: "Contact Us",
    contact_title: "Start a Conversation With Our Team",
    contact_lead:
      "Whether you are planning a public project, strengthening institutional capacity or implementing a private development, our team is ready to assist.",
    contact_loc_label: "Office Location",
    contact_loc_hint: "Serving clients nationwide across Somalia & East Africa",
    contact_email_label: "Email Address",
    contact_phone_label: "Phone & WhatsApp",
    contact_hours_label: "Business Hours",
    contact_hours_val: "Sunday \u2013 Thursday: 8:00 AM \u2013 5:00 PM EAT",
    contact_hours_hint:
      "Consultations available in person, by phone, or virtually",
    btn_copy: "Copy",
    btn_copied: "Copied",
    btn_whatsapp: "Chat Directly on WhatsApp",

    form_title: "Request a Consultation",
    form_subtitle:
      "Complete the form below and specify the service you require.",
    form_name_lbl: "Full Name",
    form_name_ph: "e.g. Mohamed Ahmed",
    form_company_lbl: "Company / Organization",
    form_company_ph: "Optional",
    form_email_lbl: "Email Address",
    form_email_ph: "you@company.com",
    form_phone_lbl: "Phone / WhatsApp",
    form_phone_ph: "+252 68 ...",
    form_service_lbl: "Service of Interest",
    opt_default: "Select a service...",
    opt_1: "1. Construction & Infrastructure",
    opt_2: "2. Procurement & Supply",
    opt_3: "3. Institutional & Strategic Development",
    opt_4: "4. IT & Digital Transformation",
    opt_5: "5. Project Management & Implementation",
    opt_6: "6. Facilities Management & Maintenance",
    opt_7: "7. Training & Capacity Building",
    opt_8: "8. Energy & Renewable Solutions",
    opt_9: "9. Health, Education & Social Development",
    opt_10: "10. Consultancy & Business Solutions",
    opt_custom: "Multiple Services / Custom Advisory",
    form_msg_lbl: "How Can We Help?",
    form_msg_ph:
      "Briefly describe your business goals, timeline, or specific support required...",
    form_submit: "Submit Inquiry",
    form_privacy: "All inquiries are treated with strict confidentiality.",

    err_name: "Please enter your full name.",
    err_email: "Please enter a valid email address.",
    err_phone: "Please enter a valid phone or WhatsApp number.",
    err_service: "Please select a service of interest.",
    err_message: "Please briefly share how we can assist you.",

    success_title: "Inquiry Ready to Send",
    success_ref_lbl: "Reference ID:",
    success_email_btn: "Open in Email Client",
    success_wa_btn: "Send via WhatsApp",
    success_reset_btn: "Submit Another Inquiry",
    success_summary_fn: (name, service) =>
      `Thank you, ${name}. Your request regarding "${service}" is ready to send directly to ${SITE_CONFIG.companyName} via email or WhatsApp.`,
    wa_default_msg: `Hello ${SITE_CONFIG.companyName}, I would like to schedule a business consultation.`,
    toast_lang: "Language switched to English",
    toast_selected: (srv) => `Selected: ${srv}`,
    toast_copied: (txt) => `Copied ${txt}`,
    toast_ready: "Consultation inquiry prepared.",

    footer_about:
      "Multi-sector project development, engineering, procurement and consultancy \u2014 supporting institutions, businesses and communities from planning through delivery and maintenance.",
    footer_nav_title: "Navigation",
    footer_srv_title: "Core Practices",
    footer_contact_title: "Get in Touch",
    footer_loc_lbl: "Location:",
    footer_email_lbl: "Email:",
    footer_phone_lbl: "Phone:",
    footer_hours_lbl: "Hours:",
    footer_hours_val: "Sun\u2013Thu, 8 AM \u2013 5 PM EAT",
    footer_rights: "All rights reserved.",
    footer_tagline: "Professionalism \u2022 Quality \u2022 Accountability",

    modal_focus_title: "Key Focus Areas & Support",
    modal_ideal_title: "Ideal For",
    modal_request_btn: "Request This Service",
    modal_close_btn: "Close",
  },

  so: {
    page_title:
      "Hilaac Partners Group | Horumarinta Mashaariicda, Injineernimada & La-talinta",
    skip_link: "U gudub nuxurka bogga",
    lang_label: "Luqadda",
    location_display: "Muqdisho, Soomaaliya",

    nav_home: "Hoyga",
    nav_about: "Nagu Saabsan",
    nav_services: "Adeegyada",
    nav_why: "Sababta Annaga",
    nav_contact: "Nala Xiriir",
    nav_cta: "Ballan Qabso",
    drawer_location:
      "Horumarinta Mashruuca \u2022 Injineernimada \u2022 La-talinta",

    hero_eyebrow: "Horumarinta Mashaariicda & La-talinta Qaybaha Badan",
    hero_title:
      "Bixinta Mashruucyo Isku-dhafan <em>Ee Qiime Waara Abuuraya.</em>",
    hero_lead:
      "HILAAC PARTNERS GROUP waxay taageertaa hay\u2019adaha dowladda, ganacsiyada iyo macaamiisha gaarka ah laga bilaabo qorsheynta, injineernimada iyo soo iibsiga ilaa fulinta, hawlgallada iyo dayactirka.",
    hero_cta_primary: "Eeg Adeegyadeenna",
    hero_cta_secondary: "La Hadal La-taliye",

    pillar_1_val: "10",
    pillar_1_lbl: "Qiyaasyo Mashruuc & La-talin oo Isku-dhafan",
    pillar_2_val: "Guud & Gaar",
    pillar_2_lbl: "Adeeg Hay\u2019adaha, Ganacsiyada & Bulshada",
    pillar_3_val: "Dhammeystiran",
    pillar_3_lbl:
      "Laga Bilaabo Qorshaha & Naqshadeynta Ilaa Hawlgalka & Dayactirka",
    pillar_4_val: "Qaybo Badan",
    pillar_4_lbl: "Khibrad Dhab ah oo Loogu Habaynayo Fulin Waara",

    about_callout_kicker: "Magaceenna & Ujeedkeenna",
    about_callout_text:
      "<strong>Hilaac</strong> wuxuu astaan u yahay muuqaal iftiimaya &mdash; oo waddooyin wax-ku-ool ah u ifiya hay\u2019adaha, ganacsiyada iyo bulshada.",
    about_eyebrow: "Ku Saabsan Hilaac Partners Group",
    about_title:
      "Shirkad Isugu Jira Qaybo Badan oo U Dhisan Mashruucyo Abuuraya Qiime Waara",
    about_lead:
      "Mashruucyo guuleysta waxay u baahan yihiin wax ka badan khibrad gooni ah \u2014 waxay u baahan yihiin qorshe isku-dhafan, fulin la isku hallayn karo iyo taageero waarta.",
    about_body:
      "<strong>HILAAC PARTNERS GROUP</strong> waa shirkad dhinacyo badan oo horumarinta mashruucyada, injineernimada, soo iibsiga iyo la-talinta ka shaqaysa, kuna adeegta hay\u2019adaha dowladda, ganacsiyada iyo macaamiisha gaarka ah. Waxaan macaamiisha ku taageernaa laga bilaabo qorsheynta iyo naqshadeynta ilaa soo iibsiga, fulinta, hawlgalka iyo dayactirka joogtada ah.",

    tab_mission: "Himiladeenna",
    tab_vision: "Aragtideenna",
    tab_values: "Qiyamka Aasaasiga ah",
    mission_text:
      "Inaan bixino xalal mashruuc oo dhaq-dhaqaaq leh, isku-dhafan oo la isku hallayn karo, kuwaasoo xoojiya hay\u2019adaha, taageera ganacsiyada isla markaana abuuraya qiime la qiyaasi karo oo bulshada.",
    vision_text:
      "Inaan noqonno la-hawlgal qasab ah oo dhinacyo badan leh, loona aqoonsado fulin xirfad leh, horumar waara iyo xalal mashruuc oo ku habboon yoolalka macmiilka.",
    values_list:
      "<li><strong>Daacadnimo &amp; Sir-ilaalin:</strong> Hawl kasta waxaan ku maareynaa qarsoodi, kalsooni, iyo anshax shaqo.</li><li><strong>Nidaam &amp; Saxnaan:</strong> Dukumentiyo cad, u-hoggaansanaan sharci, iyo dabagal joogto ah oo anshax leh.</li><li><strong>Iskaashi Dhab ah:</strong> Guusheenna waxaan ku cabbirnaa kobaca waara ee macmiil kasta oo aan u adeegno.</li>",
    about_cta_primary: "Eeg 10-ka Adeeg ee Aan Bixinno",
    about_cta_secondary: "Qabso Kulan Hordhac ah",

    services_eyebrow: "Adeegyadeenna",
    services_title:
      "Toban Adeeg oo Aasaasi ah.<br />Hal Shirkad oo La Isku Duwo.",
    services_desc:
      "HILAAC PARTNERS GROUP waxay bixisaa xalal qaybo badan, shaqsi ama isku-dhafan laga bilaabo bilowga mashruuca ilaa dhammaadka.",

    filter_all: "Dhammaan",
    filter_infrastructure: "Kaabayaasha",
    filter_development: "Horumarinta",
    filter_technology: "Tiknoolajiyadda & Hawlgallada",
    filter_consultancy: "La-talin",

    btn_view_scope: "Faahfaahin",
    btn_inquire: "Dalbo",

    srv_1_tag: "Kaabayaasha",
    srv_1_title: "Dhismaha & Kaabayaasha",
    srv_1_short: "Dhismaha & Kaabayaasha",
    srv_1_desc:
      "Dhisidda dhismayaasha, shaqooyinka madaniga ah, waddooyinka, adeegyada iyo horumarinta kaabayaasha.",

    srv_2_tag: "Soo iibsiga",
    srv_2_title: "Soo iibsiga & Saadka",
    srv_2_short: "Soo iibsiga & Saadka",
    srv_2_desc:
      "Soo helidda iyo keenidda qalabka, agabka, tiknoolajiyadda, makiinadaha iyo shuruudaha hay\u2019adaha.",

    srv_3_tag: "Horumarinta Hay\u2019adaha",
    srv_3_title: "Horumarinta Hay\u2019adaha & Istaraatiijiyadda",
    srv_3_short: "Horumarinta Hay\u2019adaha & Istaraatiijiyadda",
    srv_3_desc:
      "Horumarinta ururada, qorsheynta istaraatiijiga ah, hagaajinta ganacsiga iyo xoojinta hay\u2019adaha.",

    srv_4_tag: "Tiknoolajiyadda",
    srv_4_title: "IT & Isbeddel Dijitaal ah",
    srv_4_short: "IT & Isbeddel Dijitaal ah",
    srv_4_desc:
      "Nidaamyada software-ka iyo macluumaadka, barnaamijyada dijitaalka ah, otomaatigga iyo isku-xirka tiknoolajiyadda.",

    srv_5_tag: "Fulinta Mashruuca",
    srv_5_title: "Maareynta & Fulinta Mashruucyada",
    srv_5_short: "Maareynta & Fulinta Mashruucyada",
    srv_5_desc:
      "Qorsheynta mashruuca, isku-duwidda, kormeerka, maaraynta fulinta iyo la socodka waxqabadka.",

    srv_6_tag: "Hawlgallada",
    srv_6_title: "Maareynta Xarumaha & Dayactirka",
    srv_6_short: "Maareynta Xarumaha & Dayactirka",
    srv_6_desc:
      "Hawlgallada, dayactirka iyo maareynta dhismayaasha, xarumaha, qalabka iyo adeegyada la xiriira.",

    srv_7_tag: "Xoojinta Awoodda",
    srv_7_title: "Tababar & Horumarinta Awoodaha",
    srv_7_short: "Tababar & Horumarinta Awoodaha",
    srv_7_desc:
      "Tababar xirfadeed, horumarinta xirfadaha farsamada iyo barnaamijyada xoojinta hay\u2019adaha.",

    srv_8_tag: "Tamarta",
    srv_8_title: "Tamarta & Xalka Tamarta La Cusboonaysiin Karo",
    srv_8_short: "Tamarta & Xalka Tamarta La Cusboonaysiin Karo",
    srv_8_desc:
      "Mashruucyada tamarta, nidaamyada tamarta la cusboonaysiin karo iyo adeegyada farsamada la xiriira.",
    srv_9_tag: "Horumarinta Bulshada",
    srv_9_title: "Caafimaadka, Waxbarashada & Horumarinta Bulshada",
    srv_9_short: "Caafimaadka, Waxbarashada & Horumarinta Bulshada",
    srv_9_desc:
      "Taageerada mashruuca iyo xalalka adeegga ee dhinacyada caafimaadka, waxbarashada iyo horumarinta bulshada.",
    srv_10_tag: "La-talin",
    srv_10_title: "La-talin & Xalalka Ganacsiga",
    srv_10_short: "La-talin & Xalalka Ganacsiga",
    srv_10_desc:
      "Daraasadda suuragalnimada, la-talinta farsamada iyo maamulka, taageerada ganacsiga iyo la-talinta iskaashiga guud-gaar.",

    services_note_text:
      "Ma u baahan tahay isku-dar mashruuc, injineerna, soo iibsiga iyo la-talin?",
    services_note_link: "Dalbo xirmo mashruuc oo isku-dhafan \u2192",

    why_eyebrow: "Sababta Aad Noo Dooranayso",
    why_title: "Loo Dhisay Go\u2019aanno U Baahan Kalsooni & Saxnaan",
    why_lead:
      "Mashruucyo guuleysta waxay u baahan yihiin khibrad dhaq-dhaqaaq leh, la-hawlgalayaal la isku hallayn karo iyo fulin isku-dhafan. HILAAC PARTNERS GROUP waxay isku darsaa sifooyinkan mashruuc kasta.",
    why_caption_1: "Heerar Hay\u2019adeed",
    why_caption_2: "Faham Maxalli ah",

    why_1_title: "Khibrad Dhinacyo Badan",
    why_1_desc:
      "Khibrad dhab ah oo ku saabsan dhismaha, soo iibsiga, tiknoolajiyadda, horumarinta hay\u2019adaha iyo fulinta mashruucyada.",
    why_2_title: "La-hawlgal Keli ah oo Adeegyo Dhan",
    why_2_desc:
      "Qorsheynta, injineernimada, soo iibsiga, fulinta iyo dayactirka waxaa isku duwa hal shirkad oo mas\u2019uul ah.",
    why_3_title: "La-hawlgalayaal La isku Hallayn Karo",
    why_3_desc:
      "Isku-duwid xooggan oo ka dhexeeya macaamiisha, qandaraaslayaasha, alaab-qeybiyeyaasha, hay\u2019adaha iyo khubarada farsamada.",
    why_4_title: "Mas\u2019uuliyad Xirfadaysan",
    why_4_desc:
      "Dukumentiyo cad, go\u2019aanada oo daah-furan, warbixinno nidaamsan iyo xakamaynta mashruuca oo mas\u2019uul ah.",
    why_5_title: "Xalal Waara",
    why_5_desc:
      "Waxaan la jaanqaadinna tayada farsamada, macquulnimada ganacsi iyo baahiyaha hawlgalka muddada dheer ee yoolalka macmiilka.",
    why_6_title: "Fulin Dhammaystiran",
    why_6_desc:
      "Waxaan sii joognaa oo taageernaa laga bilaabo qorsheynta iyo naqshadeynta ilaa soo iibsiga, fulinta iyo hawlgalka joogtada ah.",

    process_kicker: "Sida Aan U Shaqeyno",
    process_title: "Hab Shaqo oo Cad oo Nidaamsan",
    step_1_badge: "Tallaabo 01",
    step_1_title: "La-talin & Faham",
    step_1_desc:
      "Waxaan cadeynaa yoolalkaaga, baaxadda, daneeyayaasha, waqtiga iyo shuruudaha mashruuca.",
    step_2_badge: "Tallaabo 02",
    step_2_title: "Qorshe Kuu Gaar ah",
    step_2_desc:
      "Waxaan diyaarnaa qorshe la taaban karo oo daboolaya shuruudaha farsamada, soo iibsiga, mas\u2019uuliyadda iyo marxaladaha.",
    step_3_badge: "Tallaabo 03",
    step_3_title: "Fulin Isku-duwan",
    step_3_desc:
      "Khubaradeennu waxay isku duwaan injineernimada, sahayda, fulinta, kormeerka iyo warbixinta.",
    step_4_badge: "Tallaabo 04",
    step_4_title: "Kobac Waara",
    step_4_desc:
      "Waxaan la soconnaa waxqabadka oo bixinnaa hawlgal, dayactir iyo taageero la-talin joogto ah.",

    cta_kicker: "Diyaar Ma U Tahay Inaad Hore U Socoto?",
    cta_title: "Aan U Rognno Yoolkaaga Xiga ee Mashruuca Xaqiiqo.",
    cta_desc:
      "La xiriir HILAAC PARTNERS GROUP si aad u hesho la-talin qarsoodi ah oo ku saabsan horumarinta mashruuca, injineernimada, soo iibsiga ama la-talinta.",
    cta_primary: "Ballan Qabso",
    cta_secondary: "Eeg Dhammaan Adeegyada",

    contact_eyebrow: "Nala Xiriir",
    contact_title: "La Bilow Wadahadal Kooxdeenna",
    contact_lead:
      "Haddii aad qorsheyneyso mashruuc guud, aad xoojinayso awoodda hay\u2019addaada ama aad fulinayso horumar gaar ah, kooxdeenna diyaar bay u tahay inay ku caawiso.",
    contact_loc_label: "Cinwaanka Xafiiska",
    contact_loc_hint:
      "Waxaan u adeegnaa macaamiisha guud ahaan Soomaaliya & Bariga Afrika",
    contact_email_label: "Cinwaanka Iimaylka",
    contact_phone_label: "Taleefanka & WhatsApp",
    contact_hours_label: "Saacadaha Shaqada",
    contact_hours_val:
      "Axad \u2013 Khamiis: 8:00 Subaxnimo \u2013 5:00 Galabnimo EAT",
    contact_hours_hint:
      "La-talinta waxaa lagu heli karaa si fool-ka-fool ah, taleefan, ama online",
    btn_copy: "Nuqul",
    btn_copied: "La nuqulay",
    btn_whatsapp: "Si Toos ah Noogala Hadal WhatsApp",

    form_title: "Codso La-talin",
    form_subtitle: "Buuxi foomka hoose oo dooro adeegga aad u baahan tahay.",
    form_name_lbl: "Magaca oo Dhammeystiran",
    form_name_ph: "tusaale: Maxamed Axmed",
    form_company_lbl: "Shirkadda / Hay\u2019adda",
    form_company_ph: "Ikhtiyaari",
    form_email_lbl: "Cinwaanka Iimaylka",
    form_email_ph: "magacaaga@shirkadda.com",
    form_phone_lbl: "Taleefanka / WhatsApp",
    form_phone_ph: "+252 68 ...",
    form_service_lbl: "Adeegga Aad Daneynayso",
    opt_default: "Dooro adeeg...",
    opt_1: "1. Dhismaha & Kaabayaasha",
    opt_2: "2. Soo iibsiga & Saadka",
    opt_3: "3. Horumarinta Hay\u2019adaha & Istaraatiijiyadda",
    opt_4: "4. IT & Isbeddel Dijitaal ah",
    opt_5: "5. Maareynta & Fulinta Mashruucyada",
    opt_6: "6. Maareynta Xarumaha & Dayactirka",
    opt_7: "7. Tababar & Horumarinta Awoodaha",
    opt_8: "8. Tamarta & Xalka Tamarta La Cusboonaysiin Karo",
    opt_9: "9. Caafimaadka, Waxbarashada & Horumarinta Bulshada",
    opt_10: "10. La-talin & Xalalka Ganacsiga",
    opt_custom: "Adeegyo Badan / La-talin Kuu Gaar ah",
    form_msg_lbl: "Sideen Kuu Caawin Karnaa?",
    form_msg_ph:
      "Si kooban u sharax yoolalkaaga ganacsi, waqtiga, ama taageerada aad u baahan tahay...",
    form_submit: "Dir Codsiga",
    form_privacy: "Dhammaan codsiyada waxaa lagu ilaaliyaa sir-ilaalin adag.",

    err_name: "Fadlan geli magacaaga oo dhammeystiran.",
    err_email: "Fadlan geli cinwaan iimayl oo sax ah.",
    err_phone: "Fadlan geli lambarka taleefanka ama WhatsApp-ka oo sax ah.",
    err_service: "Fadlan dooro adeegga aad daneynayso.",
    err_message: "Fadlan si kooban noogu sheeg sidaan kuu caawin karno.",

    success_title: "Codsigaagu Waa Diyaar",
    success_ref_lbl: "Lambarka Tixraaca:",
    success_email_btn: "Ku Fur Iimaylka",
    success_wa_btn: "Ku Dir WhatsApp",
    success_reset_btn: "Dir Codsi Kale",
    success_summary_fn: (name, service) =>
      `Waad ku mahadsan tahay, ${name}. Codsigaaga ku saabsan "${service}" wuxuu diyaar u yahay inaad si toos ah ugu dirto ${SITE_CONFIG.companyName} iimayl ama WhatsApp.`,
    wa_default_msg: `Asc ${SITE_CONFIG.companyName}, waxaan jeclaan lahaa inaan ballan la-talin ganacsi qabsado.`,
    toast_lang: "Luqadda waxaa loo beddelay Af-Soomaali",
    toast_selected: (srv) => `Waxaad dooratay: ${srv}`,
    toast_copied: (txt) => `Waa la nuqulay ${txt}`,
    toast_ready: "Codsiga la-talinta waa la diyaariyey.",

    footer_about:
      "Horumarinta mashruucyada dhinacyo badan, injineernimada, soo iibsiga iyo la-talinta \u2014 oo taageerta hay\u2019adaha, ganacsiyada iyo bulshada laga bilaabo qorsheynta ilaa fulinta iyo dayactirka.",
    footer_nav_title: "Hagaha Bogga",
    footer_srv_title: "Adeegyada Ugu Muhiimsan",
    footer_contact_title: "Nala Xiriir",
    footer_loc_lbl: "Goobta:",
    footer_email_lbl: "Iimaylka:",
    footer_phone_lbl: "Taleefanka:",
    footer_hours_lbl: "Saacadaha:",
    footer_hours_val: "Axad\u2013Khamiis, 8 Subax \u2013 5 Galab EAT",
    footer_rights: "Dhammaan xuquuqdu way dhowran tahay.",
    footer_tagline: "Xirfad \u2022 Tayada \u2022 Isla-xisaabtanka",

    modal_focus_title: "Qaybaha Ugu Muhiimsan & Taageerada",
    modal_ideal_title: "Ku Habboon",
    modal_request_btn: "Codso Adeeggan",
    modal_close_btn: "Xir",
  },
};

/* ---------------- Bilingual Service Modal Data ---------------- */
const SERVICES_DATA = {
  en: {
    1: {
      num: "01",
      tag: "Growth & Market",
      title: "Business Marketing",
      description:
        "We provide strategic marketing solutions to help businesses reach their target audiences and grow their market presence.",
      deliverables: [
        "Market positioning, target audience profiling, and competitive analysis",
        "Integrated digital and traditional campaign planning across Somalia",
        "Brand messaging, content direction, and customer acquisition funnels",
        "Performance tracking frameworks to turn visibility into commercial growth",
      ],
      idealFor:
        "Growing enterprises, new market entrants, service providers, and established brands looking to expand market share and strengthen customer engagement.",
    },
    2: {
      num: "02",
      tag: "Strategy & Investment",
      title: "Business Investment & Investor Connections",
      description:
        "We identify investment opportunities and connect businesses with potential investors and strategic partners.",
      deliverables: [
        "Opportunity identification, sector screening, and commercial readiness reviews",
        "Investor-grade company profiles, pitch preparation, and partnership briefs",
        "Targeted introductions to local, diaspora, and international investors",
        "Strategic partnership facilitation through initial discussions and alignment",
      ],
      idealFor:
        "Founders seeking growth capital, project sponsors, joint-venture partners, and investors evaluating credible opportunities in Somalia.",
    },
    3: {
      num: "03",
      tag: "Government & Legal",
      title: "Government Relations & Facilitation",
      description:
        "We bridge the gap between individuals and organizations with national development initiatives and relevant government institutions.",
      deliverables: [
        "Structured institutional liaison and stakeholder mapping across ministries and agencies",
        "Alignment advisory with national development priorities and public-sector programs",
        "Coordination of official meetings, formal correspondence, and follow-up tracking",
        "Clear navigation guidance for regulatory expectations and public-private collaboration",
      ],
      idealFor:
        "Domestic companies, international organizations, NGOs, investors, and individuals engaging with Somali public institutions and national initiatives.",
    },
    4: {
      num: "04",
      tag: "Strategy & Investment",
      title: "Business Consulting",
      description:
        "We advise businesses on their ideas, challenges, and strategic decisions to help them achieve their objectives.",
      deliverables: [
        "Feasibility reviews, business model design, and strategic growth roadmaps",
        "Operational problem-solving, governance structuring, and process improvement",
        "Market entry assessment and executive decision support",
        "Practical implementation planning with clear milestones and accountability",
      ],
      idealFor:
        "Entrepreneurs validating new concepts, family-owned businesses professionalizing operations, and leadership teams navigating pivotal decisions.",
    },
    5: {
      num: "05",
      tag: "Government & Legal",
      title: "Document Authentication & Legal Facilitation",
      description:
        "We assist companies with document notarization, authentication, and coordination with relevant government and legal authorities.",
      deliverables: [
        "Document preparation checks and completeness verification prior to submission",
        "Facilitation of notarization, attestation, and official authentication steps",
        "Coordinated liaison with relevant legal offices, ministries, and authorities",
        "Confidential handling and clear status updates from intake to final collection",
      ],
      idealFor:
        "Companies, executives, diaspora investors, and institutions requiring verified, authenticated, and properly processed legal or corporate documentation.",
    },
    6: {
      num: "06",
      tag: "Government & Legal",
      title: "Business Licensing & Registration",
      description:
        "We support businesses throughout the licensing, registration, and regulatory approval processes.",
      deliverables: [
        "Guidance on entity registration, structure selection, and filing requirements",
        "Compilation and review of licensing applications and supporting dossiers",
        "End-to-end coordination with municipal, federal, and sector regulatory bodies",
        "Compliance renewals, amendments, and ongoing regulatory readiness support",
      ],
      idealFor:
        "New startups formalizing operations, expanding companies opening new branches, and foreign or diaspora ventures establishing a compliant presence in Somalia.",
    },
    7: {
      num: "07",
      tag: "Growth & Market",
      title: "Business Promotion",
      description:
        "We promote businesses, brands, products, and services to increase their visibility and market reach.",
      deliverables: [
        "Targeted product launches, brand visibility campaigns, and promotional rollouts",
        "Corporate profile amplification across strategic channels and business networks",
        "Event, showcase, and stakeholder awareness coordination",
        "Cohesive promotional messaging designed to build trust and recognition",
      ],
      idealFor:
        "Businesses launching new products or services, companies rebranding, and organizations seeking stronger recognition across Somalia.",
    },
    8: {
      num: "08",
      tag: "People & Training",
      title: "Customer Service Training",
      description:
        "We provide customer service training to help businesses improve customer satisfaction, communication, and service quality.",
      deliverables: [
        "Practical workshops on professional communication, etiquette, and active listening",
        "Complaint resolution, service recovery, and client retention frameworks",
        "Frontline team standards for in-person, phone, and digital customer channels",
        "Tailored training modules aligned with your industry and brand values",
      ],
      idealFor:
        "Banks, telecoms, hospitality venues, clinics, retail teams, corporate reception staff, and any growing organization focused on service excellence.",
    },
  },
  so: {
    1: {
      num: "01",
      tag: "Kobaca & Suuqa",
      title: "Suuq-geynta Ganacsiga",
      description:
        "Waxaan bixinnaa xalal suuq-geyn oo istaraatiiji ah si aan uga caawinno ganacsiyada inay gaaraan macaamiishooda bartilmaameedka ah oo ay ballaariyaan joogitaankooda suuqa.",
      deliverables: [
        "Meelaynta suuqa, aqoonsiga macaamiisha bartilmaameedka ah, iyo falanqaynta tartanka",
        "Qorsheynta ololeyaal isku-dhafan oo dijitaal ah iyo kuwa dhaqameed ee Soomaaliya",
        "Diyaarinta farriinta summadda, jihaynta nuxurka, iyo soo jiidashada macaamiisha",
        "Cabirka natiijooyinka si muuqashada suuqa loogu beddelo dakhli iyo kobac ganacsi",
      ],
      idealFor:
        "Ganacsiyada koraya, shirkadaha cusub ee suuqa soo galaya, bixiyeyaasha adeegyada, iyo summadaha jira ee raba inay ballaariyaan saamigooda suuqa.",
    },
    2: {
      num: "02",
      tag: "Istaraatiijiyadda & Maalgashiga",
      title: "Maalgashiga Ganacsiga & Isku-xirka Maalgashadayaasha",
      description:
        "Waxaan aqoonsannaa fursadaha maalgashiga waxaana isku xirnaa ganacsiyada iyo maalgashadayaasha iyo la-hawlgalayaasha istaraatiijiga ah.",
      deliverables: [
        "Aqoonsiga fursadaha, qiimeynta qaybaha dhaqaalaha, iyo diyaargarowga ganacsiga",
        "Diyaarinta bogga macluumaadka shirkadda (profile) iyo soo-bandhigyo maalgashi",
        "Isku-xir bartilmaameedsan oo maalgashadayaal maxalli ah, qurba-joog, iyo caalami ah",
        "Fududeynta wada-hadallada bilowga ah ee iskaashiga iyo wada-shaqeynta istaraatiijiga ah",
      ],
      idealFor:
        "Aasaasayaasha raadinaya maalgelin kobac, mulkiilayaasha mashaariicda, la-hawlgalayaasha ganacsiga, iyo maalgashadayaasha baaraya fursado lagu kalsoonaan karo oo Soomaaliya ah.",
    },
    3: {
      num: "03",
      tag: "Dowladda & Sharciga",
      title: "Xiriirka Dowladda & Fududeynta",
      description:
        "Waxaan buuxinnaa farqiga u dhexeeya shakhsiyaadka iyo ururada marka la eego hindisayaasha horumarinta qaranka iyo hay\u2019adaha dowladda ee ay khuseyso.",
      deliverables: [
        "Xiriir hay\u2019adeed oo nidaamsan iyo mapa-garaynta wasaaradaha iyo wakaaladaha ay khuseyso",
        "La-talin ku saabsan la-jaanqaadka qorshayaasha horumarinta qaranka iyo barnaamijyada guud",
        "Isku-duwidda kulamada rasmiga ah, qoraallada hay\u2019adeed, iyo dabagalka codsiyada",
        "Hagitaan cad oo ku saabsan shuruudaha sharciga iyo iskaashiga dowladda iyo ganacsiga gaarka ah",
      ],
      idealFor:
        "Shirkadaha maxalliga ah, hay\u2019adaha caalamiga ah, NGO-yada, maalgashadayaasha, iyo shakhsiyaadka la shaqeynaya hay\u2019adaha dowladda Soomaaliya.",
    },
    4: {
      num: "04",
      tag: "Istaraatiijiyadda & Maalgashiga",
      title: "La-talinta Ganacsiga",
      description:
        "Waxaan ganacsiyada kala talinnaa fikradahooda, caqabadahooda, iyo go\u2019aanadooda istaraatiijiga ah si ay u gaaraan yoolalkooda.",
      deliverables: [
        "Qiimeynta suurtagalnimada (feasibility), naqshadeynta qaabka ganacsiga, iyo qorsheyaasha kobaca",
        "Xallinta caqabadaha hawlgalka, qaabeynta maamulka, iyo hagaajinta habraacyada shaqo",
        "Qiimeynta gelitaanka suuqa iyo taageerada go\u2019aan qaadashada hoggaanka sare",
        "Qorsheyn fulin oo dhab ah oo leh waqtiyo cad iyo isla-xisaabtan",
      ],
      idealFor:
        "Hal-abuurayaasha hubinaya fikradaha cusub, ganacsiyada qoyska ee casriyeynaya maamulkooda, iyo hoggaamiyeyaasha qaadaya go\u2019aanno muhiim ah.",
    },
    5: {
      num: "05",
      tag: "Dowladda & Sharciga",
      title: "Xaqiijinta Dukumentiyada & Fududeynta Sharciga",
      description:
        "Waxaan shirkadaha ka caawinnaa nootaayeynta, xaqiijinta dukumentiyada, iyo isku-duwidda hay\u2019adaha dowladda iyo kuwa sharci ee ay khuseyso.",
      deliverables: [
        "Hubinta diyaarinta iyo dhammeystirka dukumentiyada ka hor intaan la gudbin",
        "Fududeynta nootaayeynta, caddeynta, iyo tallaabooyinka xaqiijinta rasmiga ah",
        "Isku-duwidda xafiisyada sharciga, wasaaradaha, iyo hay\u2019adaha ay khuseyso",
        "Maareyn qarsoodi ah iyo warbixin xaaladeed oo cad laga bilaabo qabashada ilaa soo qaadista",
      ],
      idealFor:
        "Shirkadaha, madaxda, maalgashadayaasha qurba-joogta, iyo hay\u2019adaha u baahan dukumentiyo sharci oo la xaqiijiyey oo si sax ah loo marsiiyey.",
    },
    6: {
      num: "06",
      tag: "Dowladda & Sharciga",
      title: "Shatiyada Ganacsiga & Diiwaangelinta",
      description:
        "Waxaan ganacsiyada ku taageernaa dhammaan marxaladaha shati-bixinta, diiwaangelinta, iyo oggolaanshaha hay\u2019adaha sharciyeynta.",
      deliverables: [
        "Hagitaan ku saabsan diiwaangelinta shirkadda, doorashada qaabka sharci, iyo shuruudaha",
        "Diyaarinta iyo dib-u-eegista codsiyada shatiyada iyo faylasha taageeraya",
        "Isku-duwidda dhammeystiran ee dawladaha hoose, federaalka, iyo hay\u2019adaha sharciyeynta",
        "Cusbooneysiinta shatiyada, wax-ka-beddelka, iyo taageerada u-hoggaansanaanta joogtada ah",
      ],
      idealFor:
        "Ganacsiyada cusub ee sharciyeynaya hawlahooda, shirkadaha furaya laamo cusub, iyo ganacsiyada ajnabiga ama qurba-joogta ah ee Soomaaliya ka bilaabaya shaqo.",
    },
    7: {
      num: "07",
      tag: "Kobaca & Suuqa",
      title: "Xayeysiinta & Baahinta Ganacsiga",
      description:
        "Waxaan xayeysiinnaa oo aan kor u qaadnaa ganacsiyada, summadaha, alaabada, iyo adeegyada si aan u kordhinno muuqashadooda iyo gaaristooda suuqa.",
      deliverables: [
        "Daah-furka alaabada cusub, ololeyaasha muuqashada summadda, iyo qorsheyaasha xayeysiinta",
        "Kor u qaadidda sumcadda shirkadda iyadoo la adeegsanayo kanaallo istaraatiiji ah iyo shabakado ganacsi",
        "Isku-duwidda munaasabadaha, bandhigyada, iyo wacyigelinta dhinacyada ay khuseyso",
        "Farriimo xayeysiin oo midaysan oo dhisa kalsooni iyo aqoonsi suuqa ah",
      ],
      idealFor:
        "Ganacsiyada soo bandhigaya alaab ama adeegyo cusub, shirkadaha dib u habeynaya summadooda, iyo hay\u2019adaha doonaya aqoonsi xooggan oo Soomaaliya ah.",
    },
    8: {
      num: "08",
      tag: "Dadka & Tababarka",
      title: "Tababarka Adeegga Macaamiisha",
      description:
        "Waxaan bixinnaa tababarro adeegga macaamiisha ah si aan uga caawinno ganacsiyada inay horumariyaan qanacsanaanta macaamiisha, isgaarsiinta, iyo tayada adeegga.",
      deliverables: [
        "Aqoon-isweydaarsiyo wax-ku-ool ah oo ku saabsan isgaarsiinta xirfadaysan, anshaxa, iyo dhegeysiga fiican",
        "Xallinta cabashooyinka, hagaajinta adeegga, iyo hababka ilaalinta macaamiisha",
        "Heerarka kooxaha safka hore ee adeegga fool-ka-foolka ah, taleefanka, iyo kanaallada dijitaalka ah",
        "Cutubyo tababar oo loo qaabeeyey warshadahaaga iyo qiyamka summaddaada",
      ],
      idealFor:
        "Bangiyada, shirkadaha isgaarsiinta, hoteellada, xarumaha caafimaadka, tafaariiqda, shaqaalaha soo dhaweynta, iyo ganacsi kasta oo diiradda saaraya tayada adeegga.",
    },
  },
};

const PROFILE_SERVICES = {
  en: {
    1: [
      "Construction & Infrastructure",
      "Building construction, civil works, roads, utilities, engineering and infrastructure development.",
      [
        "Civil and building works",
        "Road and utility infrastructure",
        "Engineering and technical delivery",
        "Construction supervision",
      ],
      "Government, private developers and institutions requiring reliable infrastructure delivery.",
    ],
    2: [
      "Procurement & Supply",
      "Sourcing and supply of equipment, materials, technology, machinery and institutional requirements.",
      [
        "Supplier sourcing and evaluation",
        "Technical specification support",
        "Equipment and materials supply",
        "Delivery coordination",
      ],
      "Government agencies, institutions and organizations with operational supply requirements.",
    ],
    3: [
      "Institutional & Strategic Development",
      "Organizational development, strategic planning, business improvement and institutional strengthening.",
      [
        "Organizational and strategic planning",
        "Business process improvement",
        "Institutional capacity assessment",
        "Implementation roadmaps",
      ],
      "Public institutions, NGOs and businesses seeking sustainable organizational growth.",
    ],
    4: [
      "IT & Digital Transformation",
      "Software and information systems development, digital platforms, automation and technology integration.",
      [
        "Software and information systems",
        "Digital platform development",
        "Process automation",
        "Technology integration",
      ],
      "Organizations modernizing operations and adopting efficient digital systems.",
    ],
    5: [
      "Project Management & Implementation",
      "Project planning, coordination, supervision, delivery management and performance monitoring.",
      [
        "Project planning and control",
        "Stakeholder coordination",
        "Supervision and reporting",
        "Performance monitoring",
      ],
      "Public and private sector clients requiring accountable project delivery.",
    ],
    6: [
      "Facilities Management & Maintenance",
      "Operation, maintenance and management of buildings, facilities, equipment and related services.",
      [
        "Facilities operations",
        "Preventive and corrective maintenance",
        "Equipment management",
        "Service performance reporting",
      ],
      "Organizations managing buildings, campuses, infrastructure and technical facilities.",
    ],
    7: [
      "Training & Capacity Building",
      "Professional training, technical skills development and institutional capacity-building programmes.",
      [
        "Technical and professional training",
        "Institutional skills development",
        "Training needs assessment",
        "Capacity-building programmes",
      ],
      "Government bodies, institutions, contractors and professional teams.",
    ],
    8: [
      "Energy & Renewable Solutions",
      "Energy projects, renewable energy systems and related technical services.",
      [
        "Energy project planning",
        "Renewable energy systems",
        "Technical installation support",
        "Operations and maintenance",
      ],
      "Institutions and businesses seeking reliable and sustainable energy solutions.",
    ],
    9: [
      "Health, Education & Social Development",
      "Project support and service solutions for health, education and community development initiatives.",
      [
        "Health and education projects",
        "Community development support",
        "Programme implementation",
        "Stakeholder coordination",
      ],
      "Government agencies, NGOs, development partners and community organizations.",
    ],
    10: [
      "Consultancy & Business Solutions",
      "Feasibility studies, technical and management consultancy, business support and public-private partnership advisory.",
      [
        "Feasibility and project studies",
        "Technical and management advisory",
        "Business support services",
        "Public-private partnership advisory",
      ],
      "Public institutions, investors and businesses evaluating or implementing projects.",
    ],
  },
  so: {
    1: [
      "Dhismaha & Kaabayaasha",
      "Dhisidda dhismayaasha, shaqooyinka madaniga ah, waddooyinka, adeegyada iyo horumarinta kaabayaasha.",
      [
        "Shaqooyinka dhismaha iyo madaniga",
        "Kaabayaasha waddooyinka iyo adeegyada",
        "Injineernimada iyo fulinta farsamada",
        "Kormeerka dhismaha",
      ],
      "Hay\u2019adaha dowladda, horumariyayaasha gaarka ah iyo hay\u2019adaha u baahan fulinta kaabayaasha.",
    ],
    2: [
      "Soo iibsiga & Saadka",
      "Soo helidda iyo keenidda qalabka, agabka, tiknoolajiyadda, makiinadaha iyo shuruudaha hay\u2019adaha.",
      [
        "Soo saarista iyo qiimeynta alaab-qeybiyeyaasha",
        "Taageerada tilmaamaha farsamada",
        "Soo dejinta qalabka iyo agabka",
        "Isku-duwidda keenista",
      ],
      "Hay\u2019adaha dowladda, ururada iyo shirkadaha leh baahiyo sahay oo joogto ah.",
    ],
    3: [
      "Horumarinta Hay\u2019adaha & Istaraatiijiyadda",
      "Horumarinta ururada, qorsheynta istaraatiijiga ah, hagaajinta ganacsiga iyo xoojinta hay\u2019adaha.",
      [
        "Qorsheynta hay\u2019adeed iyo istaraatiijiga ah",
        "Hagaajinta habraacyada ganacsiga",
        "Qiimeynta awoodaha hay\u2019adda",
        "Khariidadaha fulinta",
      ],
      "Hay\u2019adaha guud, NGO-yada iyo ganacsiyada doonaya kobac hay\u2019adeed oo waara.",
    ],
    4: [
      "IT & Isbeddel Dijitaal ah",
      "Horumarinta software-ka iyo nidaamyada macluumaadka, barnaamijyada dijitaalka ah, otomaatigga iyo isku-xirka tiknoolajiyadda.",
      [
        "Software-ka iyo nidaamyada macluumaadka",
        "Horumarinta barnaamijyada dijitaalka ah",
        "Otomaatigga habraacyada",
        "Isku-xirka tiknoolajiyadda",
      ],
      "Hay\u2019adaha casriyeynaya hawlgalladooda iyo adeegsanaya nidaamyo dijitaal ah oo hufan.",
    ],
    5: [
      "Maareynta & Fulinta Mashruucyada",
      "Qorsheynta mashruuca, isku-duwidda, kormeerka, maaraynta fulinta iyo la socodka waxqabadka.",
      [
        "Qorsheynta iyo xakamaynta mashruuca",
        "Isku-duwidda daneeyayaasha",
        "Kormeerka iyo warbixinta",
        "La socodka waxqabadka",
      ],
      "Macaamiisha guud iyo kuwa gaarka ah ee u baahan fulin mashruuc oo isla-xisaabsan.",
    ],
    6: [
      "Maareynta Xarumaha & Dayactirka",
      "Hawlgallada, dayactirka iyo maareynta dhismayaasha, xarumaha, qalabka iyo adeegyada la xiriira.",
      [
        "Hawlgallada xarumaha",
        "Dayactir joogto ah iyo mid hagaajin ah",
        "Maareynta qalabka",
        "Warbixinta waxqabadka adeegga",
      ],
      "Hay\u2019adaha maamula dhismayaasha, xarumaha, kaabayaasha iyo xarumaha farsamada.",
    ],
    7: [
      "Tababar & Horumarinta Awoodaha",
      "Tababar xirfadeed, horumarinta xirfadaha farsamada iyo barnaamijyada xoojinta hay\u2019adaha.",
      [
        "Tababar xirfadeed iyo farsamo",
        "Horumarinta xirfadaha hay\u2019adda",
        "Qiimeynta baahiyaha tababbarka",
        "Barnaamijyada xoojinta awoodaha",
      ],
      "Hay\u2019adaha dowladda, ururada, qandaraaslayaasha iyo kooxaha xirfadlayaasha ah.",
    ],
    8: [
      "Tamarta & Xalka Tamarta La Cusboonaysiin Karo",
      "Mashruucyada tamarta, nidaamyada tamarta la cusboonaysiin karo iyo adeegyada farsamada la xiriira.",
      [
        "Qorsheynta mashruucyada tamarta",
        "Nidaamyada tamarta la cusboonaysiin karo",
        "Taageerada rakibaadda farsamada",
        "Hawlgallada iyo dayactirka",
      ],
      "Hay\u2019adaha iyo ganacsiyada raadinaya xal tamareed oo la isku hallayn karo oo waara.",
    ],
    9: [
      "Caafimaadka, Waxbarashada & Horumarinta Bulshada",
      "Taageerada mashruuca iyo xalalka adeegga ee dhinacyada caafimaadka, waxbarashada iyo horumarinta bulshada.",
      [
        "Mashruucyada caafimaadka iyo waxbarashada",
        "Taageerada horumarinta bulshada",
        "Fulinta barnaamijyada",
        "Isku-duwidda daneeyayaasha",
      ],
      "Hay\u2019adaha dowladda, NGO-yada, la-hawlgalayaasha horumarinta iyo ururada bulshada.",
    ],
    10: [
      "La-talin & Xalalka Ganacsiga",
      "Daraasadda suuragalnimada, la-talinta farsamada iyo maamulka, taageerada ganacsiga iyo la-talinta iskaashiga guud-gaar.",
      [
        "Daraasadda suuragalnimada",
        "La-talinta farsamada iyo maamulka",
        "Taageerada xalalka ganacsiga",
        "La-talinta iskaashiga guud-gaar",
      ],
      "Hay\u2019adaha guud, maalgashadayaasha iyo ganacsiyada qiimeeya ama fulaya mashruucyo.",
    ],
  },
};

Object.entries(PROFILE_SERVICES).forEach(([lang, services]) => {
  Object.entries(services).forEach(
    ([id, [title, description, deliverables, idealFor]]) => {
      SERVICES_DATA[lang][id] = {
        num: String(id).padStart(2, "0"),
        tag:
          lang === "en"
            ? title.includes("Infrastructure")
              ? "Infrastructure"
              : title.includes("Supply")
                ? "Procurement"
                : title.includes("IT")
                  ? "Technology"
                  : title.includes("Project")
                    ? "Project Delivery"
                    : title.includes("Facilities")
                      ? "Operations"
                      : title.includes("Training")
                        ? "Capacity Building"
                        : title.includes("Energy")
                          ? "Energy"
                          : title.includes("Health")
                            ? "Social Development"
                            : "Consultancy"
            : title,
        title,
        description,
        deliverables,
        idealFor,
      };
    },
  );
});

/* ---------------- Runtime State ---------------- */
let currentLang = "en";
let activeModalServiceId = null;
let lastSubmission = null;

function t(key) {
  return (
    (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
    TRANSLATIONS.en[key] ||
    key
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("hilaac_lang");
  currentLang = saved === "so" || saved === "en" ? saved : "en";

  applySiteConfig();
  initLanguageSwitcher();
  applyLanguage(currentLang, { silent: true });

  initHeaderAndNav();
  initTabs();
  initServiceFilters();
  initServiceModal();
  initContactForm();
  initCopyButtons();
  initScrollReveal();
  initBackToTop();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* ---------------- Language Switcher (EN | SO) ---------------- */
function initLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang && lang !== currentLang) {
        applyLanguage(lang);
      }
    });
  });
}

function applyLanguage(lang, opts = {}) {
  currentLang = lang === "so" ? "so" : "en";
  localStorage.setItem("hilaac_lang", currentLang);
  document.documentElement.lang = currentLang;
  document.title = t("page_title");

  // Update active toggle state on desktop & mobile buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  // Plain text elements
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  // Rich HTML elements (emphasis, strong, line breaks, lists)
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    const val = t(key);
    if (typeof val === "string") {
      el.innerHTML = val;
    }
  });

  // Placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const val = t(key);
    if (typeof val === "string") {
      el.placeholder = val;
    }
  });

  // Dynamic location text
  const locText = t("location_display");
  const addressEl = document.getElementById("officeAddress");
  const footerLocEl = document.getElementById("footerLocation");
  if (addressEl) addressEl.textContent = locText;
  if (footerLocEl) footerLocEl.textContent = locText;

  // Update WhatsApp button message for chosen language
  const waBtn = document.querySelector(".direct-whatsapp a");
  if (waBtn && SITE_CONFIG.whatsappNumber) {
    waBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      t("wa_default_msg"),
    )}`;
  }

  // Re-render modal if currently open
  const modal = document.getElementById("serviceModal");
  if (modal && !modal.hidden && activeModalServiceId) {
    populateServiceModal(activeModalServiceId);
  }

  // Re-render confirmation summary if visible
  const successBox = document.getElementById("formSuccess");
  if (successBox && !successBox.hidden && lastSubmission) {
    const summaryEl = document.getElementById("successSummary");
    if (summaryEl) {
      summaryEl.textContent = t("success_summary_fn")(
        lastSubmission.fullName,
        getLocalizedServiceLabel(lastSubmission.service),
      );
    }
  }

  if (!opts.silent) {
    showToast(t("toast_lang"));
  }
}

function getLocalizedServiceLabel(canonicalValue) {
  const entry = Object.entries(SERVICE_OPTION_VALUES).find(
    ([, val]) => val === canonicalValue,
  );
  if (entry) {
    const id = entry[0];
    return (
      (SERVICES_DATA[currentLang][id] &&
        SERVICES_DATA[currentLang][id].title) ||
      canonicalValue
    );
  }
  if (canonicalValue === "Multiple Services / Custom Advisory") {
    return t("opt_custom");
  }
  return canonicalValue;
}

/* ---------------- Apply Central Config ---------------- */
function applySiteConfig() {
  const emailEl = document.getElementById("officeEmail");
  const footerEmailEl = document.getElementById("footerEmail");
  const phoneEl = document.getElementById("officePhone");
  const footerPhoneEl = document.getElementById("footerPhone");
  const addressEl = document.getElementById("officeAddress");
  const footerLocEl = document.getElementById("footerLocation");

  if (emailEl) {
    emailEl.textContent = SITE_CONFIG.email;
    emailEl.href = `mailto:${SITE_CONFIG.email}`;
    const btn = emailEl
      .closest(".contact-value-row")
      ?.querySelector(".copy-btn");
    if (btn) btn.dataset.copy = SITE_CONFIG.email;
  }
  if (footerEmailEl) {
    footerEmailEl.textContent = SITE_CONFIG.email;
    footerEmailEl.href = `mailto:${SITE_CONFIG.email}`;
  }
  if (phoneEl) {
    phoneEl.textContent = SITE_CONFIG.phoneDisplay;
    phoneEl.href = `tel:${SITE_CONFIG.phoneRaw}`;
    const btn = phoneEl
      .closest(".contact-value-row")
      ?.querySelector(".copy-btn");
    if (btn) btn.dataset.copy = SITE_CONFIG.phoneRaw;
  }
  if (footerPhoneEl) {
    footerPhoneEl.textContent = SITE_CONFIG.phoneDisplay;
    footerPhoneEl.href = `tel:${SITE_CONFIG.phoneRaw}`;
  }
  if (addressEl) addressEl.textContent = SITE_CONFIG.location;
  if (footerLocEl) footerLocEl.textContent = SITE_CONFIG.location;

  // Sync WhatsApp button
  const waBtn = document.querySelector(".direct-whatsapp a");
  if (waBtn && SITE_CONFIG.whatsappNumber) {
    waBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      t("wa_default_msg"),
    )}`;
  }

  // Sync footer social & email icons
  const socials = SITE_CONFIG.socials || {};
  document.querySelectorAll("[data-social]").forEach((link) => {
    const key = link.dataset.social;
    if (key === "email") {
      link.href = `mailto:${SITE_CONFIG.email}`;
      return;
    }
    const url = (socials[key] || "").trim();
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#contact";
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });
}

/* ---------------- Header, Active Nav & Mobile Drawer ---------------- */
function initHeaderAndNav() {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("mobileBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const mobileLinks = drawer?.querySelectorAll(".mobile-link") || [];
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const onScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    let current = "home";
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        current = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`,
      );
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const openDrawer = () => {
    drawer.hidden = false;
    backdrop.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  navToggle?.addEventListener("click", openDrawer);
  drawerClose?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  mobileLinks.forEach((link) => link.addEventListener("click", closeDrawer));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) {
      closeDrawer();
    }
  });
}

/* ---------------- About Section Tabs ---------------- */
function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  const activateTab = (btn) => {
    const targetId = btn.getAttribute("aria-controls");
    buttons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    panels.forEach((panel) => {
      const show = panel.id === targetId;
      panel.hidden = !show;
      panel.classList.toggle("active", show);
    });
  };

  buttons.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateTab(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = buttons[(idx + dir + buttons.length) % buttons.length];
        next.focus();
        activateTab(next);
      }
    });
  });
}

/* ---------------- Service Category Filter ---------------- */
function initServiceFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".service-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) card.classList.add("visible");
      });
    });
  });
}

/* ---------------- Service Detail Modal & Pre-fill ---------------- */
function populateServiceModal(id) {
  const data =
    (SERVICES_DATA[currentLang] && SERVICES_DATA[currentLang][id]) ||
    SERVICES_DATA.en[id];
  if (!data) return;

  const modalNum = document.getElementById("modalNum");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalIdealFor = document.getElementById("modalIdealFor");

  modalNum.textContent = data.num;
  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;
  modalIdealFor.textContent = data.idealFor;

  modalDeliverables.innerHTML = "";
  data.deliverables.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalDeliverables.appendChild(li);
  });
}

function initServiceModal() {
  const modal = document.getElementById("serviceModal");
  const closeBtn = document.getElementById("modalClose");
  const dismissBtn = document.getElementById("modalDismissBtn");
  const requestBtn = document.getElementById("modalRequestBtn");

  const openModal = (id) => {
    activeModalServiceId = id;
    populateServiceModal(id);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-service]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const id = el.dataset.openService;
      if (el.tagName === "A") {
        e.preventDefault();
        document
          .getElementById("services")
          ?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => openModal(id), 320);
      } else {
        openModal(id);
      }
    });
  });

  document.querySelectorAll("[data-request-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.requestService;
      jumpToContactWithService(id);
    });
  });

  requestBtn?.addEventListener("click", () => {
    const id = activeModalServiceId;
    closeModal();
    jumpToContactWithService(id);
  });

  closeBtn?.addEventListener("click", closeModal);
  dismissBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function jumpToContactWithService(serviceIdOrValue) {
  const select = document.getElementById("serviceSelect");
  const formWrap = document.getElementById("contactForm");
  const successBox = document.getElementById("formSuccess");

  if (formWrap && successBox && formWrap.hidden) {
    formWrap.hidden = false;
    successBox.hidden = true;
  }

  const canonical = SERVICE_OPTION_VALUES[serviceIdOrValue] || serviceIdOrValue;
  if (select && canonical) {
    select.value = canonical;
  }

  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    document.getElementById("fullName")?.focus({ preventScroll: true });
  }, 550);
  showToast(t("toast_selected")(getLocalizedServiceLabel(canonical)));
}

/* ---------------- Contact Form Validation & Submission ---------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const successBox = document.getElementById("formSuccess");
  const summaryEl = document.getElementById("successSummary");
  const refIdEl = document.getElementById("refId");
  const mailtoBtn = document.getElementById("mailtoFallback");
  const whatsappBtn = document.getElementById("whatsappFallback");
  const resetBtn = document.getElementById("resetFormBtn");

  if (!form) return;

  const setError = (fieldName, message) => {
    const input = form.elements[fieldName];
    const err = document.getElementById(`err-${fieldName}`);
    const group = input?.closest(".form-group");
    if (group) group.classList.toggle("invalid", Boolean(message));
    if (err) err.textContent = message || "";
  };

  form.addEventListener("input", (e) => {
    if (e.target.name) setError(e.target.name, "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = form.fullName.value.trim();
    const company = form.company.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value.trim();
    const message = form.message.value.trim();

    let valid = true;

    if (fullName.length < 2) {
      setError("fullName", t("err_name"));
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", t("err_email"));
      valid = false;
    }
    if (phone.length < 7) {
      setError("phone", t("err_phone"));
      valid = false;
    }
    if (!service) {
      setError("service", t("err_service"));
      valid = false;
    }
    if (message.length < 10) {
      setError("message", t("err_message"));
      valid = false;
    }

    if (!valid) return;

    const refNum = `HPG-${Math.floor(1000 + Math.random() * 9000)}`;
    const displayService = getLocalizedServiceLabel(service);
    lastSubmission = { fullName, service, refNum };

    const bodyText = [
      `Reference: ${refNum}`,
      `Name: ${fullName}`,
      company ? `Company: ${company}` : null,
      `Email: ${email}`,
      `Phone/WhatsApp: ${phone}`,
      `Service: ${service}`,
      `Language: ${currentLang.toUpperCase()}`,
      "",
      "Inquiry Details:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    refIdEl.textContent = refNum;
    summaryEl.textContent = t("success_summary_fn")(fullName, displayService);

    mailtoBtn.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `Consultation Inquiry [${refNum}] - ${service}`,
    )}&body=${encodeURIComponent(bodyText)}`;

    whatsappBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      `Hello ${SITE_CONFIG.companyName},\n\n${bodyText}`,
    )}`;

    form.hidden = true;
    successBox.hidden = false;
    showToast(t("toast_ready"));
  });

  resetBtn?.addEventListener("click", () => {
    lastSubmission = null;
    form.reset();
    form.hidden = false;
    successBox.hidden = true;
  });
}

/* ---------------- Quick Copy Buttons ---------------- */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      btn.textContent = t("btn_copied");
      showToast(t("toast_copied")(text));
      setTimeout(() => {
        btn.textContent = t("btn_copy");
      }, 1800);
    });
  });
}

/* ---------------- Scroll Reveal ---------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------------- Back to Top ---------------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      btn.hidden = window.scrollY < 500;
    },
    { passive: true },
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------- Toast Helper ---------------- */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}
