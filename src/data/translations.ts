import type { Language } from "@/context/LanguageContext";

export const translations = {
  en: {
    brand: {
      name: "QUASAR AUTOMATION",
      tagline: "Manufacturer of Precision Engineering Components",
      specialization: "CNC & VMC Job Work Specialist",
      locationShort: "Coimbatore, Tamil Nadu",
    },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      machinery: "Machinery",
      quality: "Quality",
      team: "Our Team",
      contact: "Contact",
      sendEnquiry: "Send Enquiry",
      downloadPdf: "Download Profile PDF",
      requestQuote: "Request Job-Work Quote",
    },
    hero: {
      badge: "Coimbatore, Tamil Nadu • CNC & VMC Job Work Specialist",
      headlineLine1: "PRECISION ENGINEERING.",
      headlineLine2: "POWERED BY EXPERTISE.",
      supporting:
        "Precision machining solutions for automobile, valve, pump and general industrial applications.",
      ctaCapabilities: "Explore Our Capabilities",
      ctaContact: "Contact Our Team",
      ctaPdf: "Company Profile PDF",
      taglineLabel: "Tagline:",
      visualNote: "Interactive 3D VMC visual representation",
      viewPhotos: "View actual shop-floor machine photos",
      scroll: "Scroll",
      hudTitle: "3D VMC Work Envelope Preview",
      hudSub: "Move cursor to inspect • Actual machines shown below",
    },
    stats: {
      items: [
        {
          id: "experience",
          value: 18,
          suffix: " Years",
          label: "Proprietor's Experience",
          detail: "Hands-on CNC/VMC programming, setting & precision machining",
        },
        {
          id: "machines",
          value: 2,
          suffix: "",
          label: "VMC Machines",
          detail: "FEELER VMP-40A & GLOBAL VMC 800 Vertical Machining Centers",
        },
        {
          id: "facility",
          value: 850,
          suffix: " Sq. Ft.",
          label: "Industrial Building",
          detail: "Dedicated shop-floor facility at N.G.G.O. Colony Industrial Area",
        },
        {
          id: "power",
          value: 20,
          suffix: " HP",
          label: "Power Connection",
          detail: "Industrial electrical supply backed by 45 KVA servo stabilizer",
        },
      ],
    },
    about: {
      eyebrow: "About Us",
      title: "Precision Component Manufacturing Built on 18 Years of Shop-Floor Mastery",
      intro:
        "QUASAR AUTOMATION is a Coimbatore-based precision engineering and CNC/VMC job-work business. Proprietor M. Pandiaraj brings extensive experience in precision component manufacturing and machining operations. The business currently serves job orders in and around Coimbatore and is expanding into its own CNC component manufacturing activities.",
      expHeading: "Proprietor's Industrial Experience Background",
      expSub:
        "Prior engineering tenure across precision manufacturing firms in Coimbatore and Malaysia:",
      expRecordPrefix: "Experience Record",
      readMore: "Read Full Company Overview",
      meetTeam: "Meet Our Workforce",
      cardEyebrow: "Official Company Overview",
      labels: {
        businessName: "Business Name",
        proprietor: "Proprietor",
        location: "Location",
        previousExperience: "Previous Experience",
      },
      cardFooterNote: "Expanding into own CNC component manufacturing",
      inspectMachinery: "Inspect Our Machinery →",
    },
    services: {
      eyebrow: "What We Do",
      title: "Applications & Precision Machining Services",
      subtitle:
        "Dedicated CNC and VMC job-work machining capabilities supporting small- to medium-quantity industrial component requirements.",
      ctaQuote: "Request Machining Quote",
      exploreDetails: "Explore Details",
      viewingDetails: "Viewing Details",
      enquire: "Enquire →",
      selectedEyebrow: "Selected Capability Detail",
      coveredLabel: "Covered Components & Operations",
      items: [
        {
          id: "automobile-components",
          title: "Automobile Components",
          shortDescription: "Precision machining for automobile components.",
          detailedSummary:
            "CNC and VMC machining for precision automobile components manufactured to customer-specific drawings and dimensional requirements across small- to medium-quantity batch orders.",
          machiningFocus: "VMC Milling & Multi-Face Indexing",
          applications: [
            "Precision CNC & VMC milling operations",
            "4th-axis rotary indexing machining support",
            "Dimensional verification with digital height gauge, micrometers & bore gauges",
          ],
        },
        {
          id: "valve-bodies",
          title: "Valve Bodies",
          shortDescription: "Gate, check, globe and ball valve bodies.",
          detailedSummary:
            "Dedicated precision machining for gate, check, globe, and ball valve bodies requiring accurate bore alignment, flange facing, and repeatable geometry.",
          machiningFocus: "Bore Alignment & Multi-Axis Valve Body Machining",
          applications: [
            "Gate valve bodies",
            "Check valve bodies",
            "Globe valve bodies",
            "Ball valve bodies",
          ],
        },
        {
          id: "valve-parts",
          title: "Valve Parts",
          shortDescription: "Adapter, bonnet, wedge, yoke and lander.",
          detailedSummary:
            "Precision-machined mating sub-assemblies and structural valve hardware produced for industrial valve manufacturers in and around Coimbatore.",
          machiningFocus: "Mating Surfaces, Threading & Precision Profiling",
          applications: ["Adapters", "Bonnets", "Wedges", "Yokes", "Landers"],
        },
        {
          id: "pump-components",
          title: "Pump Components",
          shortDescription: "All types of pump components.",
          detailedSummary:
            "Precision machining for all types of pump components supporting Coimbatore's pump manufacturing ecosystem with consistent quality checks and weekly delivery schedules.",
          machiningFocus: "Concentric Boring & Face Milling",
          applications: [
            "Pump housings, brackets & covers",
            "Concentric bore & mounting face machining",
            "Small- to medium-batch job work execution",
          ],
        },
        {
          id: "general-industrial",
          title: "General Industrial",
          shortDescription: "General industrial precision machining.",
          detailedSummary:
            "Flexible CNC and VMC job-work machining for custom industrial brackets, blocks, fixtures, and engineering assemblies tailored to client technical specifications.",
          machiningFocus: "Custom Technical Drawing Execution",
          applications: [
            "Custom engineered blocks & mounting plates",
            "Prototype & recurring weekly batch production",
            "Finished component packing & quality verification",
          ],
        },
      ],
    },
    machinery: {
      eyebrow: "Our Capability",
      title: "Machinery & Shop-Floor Equipment",
      subtitle:
        "Original photographs of our installed Vertical Machining Centers, 4th-axis rotary indexing table, power conditioning, metrology surface table, and air utility systems.",
      viewInstruments: "View 13 Quality Inspection Instruments",
      inspectBtn: "Inspect",
      tableTitle: "VMC Axis Travel Comparison Table",
      tableSub: "Verified machine axis specifications from company profile",
      tableCta: "Discuss Component Envelope →",
      colMachine: "VMC Machine",
      lightboxNote: "Original shop-floor equipment photograph from company profile",
      items: [
        {
          id: "feeler-vmp-40a",
          category: "VMC Machining Center",
          shortRole: "Primary Vertical Machining Center with 1000 × 520 × 505 mm axis travel",
          highlights: [
            "X-Axis Travel: 1000 mm",
            "Y-Axis Travel: 520 mm",
            "Z-Axis Travel: 505 mm",
            "Precision CNC/VMC component machining",
          ],
        },
        {
          id: "global-vmc-800",
          category: "VMC Machining Center",
          shortRole: "Vertical Machining Center with 800 × 550 × 550 mm axis travel",
          highlights: [
            "X-Axis Travel: 800 mm",
            "Y-Axis Travel: 550 mm",
            "Z-Axis Travel: 550 mm",
            "Supports valve, pump & automobile batch work",
          ],
        },
        {
          id: "ucam-rotary-table",
          category: "Rotary Indexing",
          shortRole: "Ø250 mm 4th-axis rotary indexing attachment for multi-face VMC operations",
          highlights: [
            "Table Diameter: Ø250 mm",
            "Enables multi-angle indexing on VMC setups",
            "Reduces secondary manual refixturing",
          ],
        },
        {
          id: "servo-stabilizer-45-kva",
          category: "Power Conditioning",
          shortRole: "Dedicated voltage stabilization protecting CNC/VMC electronics and drives",
          highlights: [
            "Rated Capacity: 45 KVA",
            "Stabilizes 20 HP shop-floor electrical load",
            "Protects CNC spindle & servo controllers",
          ],
        },
        {
          id: "surface-table-bench-center",
          category: "Metrology Equipment",
          shortRole: "1000 × 1000 × 150 mm SPT Metrology reference table for dimensional inspection",
          highlights: [
            "Dimensions: 1000 × 1000 × 150 mm",
            "Make: SPT Metrology",
            "Supports runout, flatness & height-gauge inspection",
          ],
        },
        {
          id: "air-compressor-7-5hp",
          category: "Utility & Pneumatics",
          shortRole: "Shop-floor compressed air supply for VMC pneumatic systems and cleaning",
          highlights: [
            "Motor Rating: 7.5 HP",
            "Continuous compressed air for VMC tool clamping & air blast",
            "Supports clean and organized shop operations",
          ],
        },
      ],
    },
    quality: {
      eyebrow: "Quality Assurance",
      title: "Dimensional Inspection & Measuring Instruments",
      subtitle:
        "The following 13 calibrated measuring instruments support dimensional inspection and component quality checks across every machined batch.",
      ctaSubmit: "Submit Inspection Requirements",
      searchPlaceholder: "Search instrument, range, or make...",
      showingPrefix: "Showing",
      ofText: "of",
      instrumentsWord: "instruments",
      emptyText: "No measuring instruments match your current search filter.",
      cols: {
        no: "No.",
        instrument: "Instrument",
        category: "Category",
        range: "Range / Size",
        make: "Make",
        qty: "Qty",
      },
      categories: {
        All: "All",
        "Height & Surface Reference": "Height & Surface Reference",
        Calipers: "Calipers",
        "Outside Micrometers": "Outside Micrometers",
        "Bore Dial Gauges": "Bore Dial Gauges",
        "Workholding & Alignment": "Workholding & Alignment",
      },
    },
    team: {
      eyebrow: "Our Team & Plant",
      title: "Skilled CNC & VMC Workforce",
      subtitle:
        "Experienced programming, setting, technical maintenance, and VMC machine operation personnel supporting reliable batch execution.",
      qualificationLabel: "Qualification:",
      proprietorBadge: "Proprietor",
      experienceLabel: "Industry Experience",
      roles: {
        "m-pandiaraj": "VMC Programmer / Setter; Customer Support",
        "c-walter-vetrivel": "Technician",
        "senthil-prabakaran": "Operator",
        "surya-prakash": "Operator",
        hariharan: "Operator",
      },
      expTexts: {
        "m-pandiaraj": "18 years",
        "c-walter-vetrivel": "5 years",
        "senthil-prabakaran": "2 years",
        "surya-prakash": "1 year",
        hariharan: "1 year",
      },
    },
    infrastructure: {
      eyebrow: "Plant & Utilities",
      title: "Infrastructure & Strategic Location",
      subtitle:
        "Purpose-built industrial shop floor in N.G.G.O. Colony Industrial Area, Coimbatore, supported by dedicated electrical, water, and highway logistics infrastructure.",
      strategicEyebrow: "Strategic Location",
      strategicTitle: "Coimbatore Industrial Hub Connectivity",
      strategicText:
        "Located in Coimbatore’s industrial hub, Tamil Nadu, approximately 15 km from Coimbatore International Airport and close to the National Highway network, supporting convenient logistics and connectivity.",
      airportLabel: "Airport Proximity",
      airportValue: "~15 km",
      airportSub: "From Coimbatore International Airport",
      items: [
        {
          id: "building",
          title: "Dedicated Industrial Building",
          description: "850 sq. ft. industrial building under Quasar Automation",
          metric: "850 Sq. Ft.",
        },
        {
          id: "power",
          title: "Industrial Power Supply",
          description: "20 HP industrial electrical connection",
          metric: "20 HP",
        },
        {
          id: "water",
          title: "Dual Water Supply",
          description: "Borewell and Panchayat dual water-line connection",
          metric: "Dual Line",
        },
        {
          id: "connectivity",
          title: "Highway Connectivity",
          description: "Well-connected to local and national highways",
          metric: "NH Access",
        },
      ],
    },
    strategy: {
      eyebrow: "Growth & Operations",
      title: "Business Strategy & Quality Policy",
      subtitle:
        "Structured weekly job-order execution focused on consistent quality, organized operations, and dependable delivery for engineering customers.",
      pillarsTitle: "Operational Focus Pillars",
      pillars: [
        "Targeting small- to medium-quantity orders",
        "Focus on cost-effective, high-output precision manufacturing",
        "Skilled workforce and experienced management",
        "Clean and organized workspace",
        "Consistent customer delivery",
      ],
      policyTitle: "Quality Policy",
      policyQuote:
        "Delivering complete customer satisfaction by providing high-quality, reliable and cost-effective engineering solutions on time – every time.",
      ordersTitle: "Current Job Orders",
      operationsSummary:
        "Small- to medium-quantity job orders in and around the Coimbatore region are handled on a weekly schedule, meeting customer-specific technical requirements, maintaining a clean and safe working environment, and packing and delivering finished components to quality and quantity requirements.",
    },
    contact: {
      eyebrow: "Get In Touch",
      title: "Contact & Machining Enquiry",
      subtitle:
        "Reach out to QUASAR AUTOMATION in N.G.G.O. Colony Industrial Area, Coimbatore for small- to medium-batch CNC and VMC job-work orders.",
      cardTitle: "Contact Information",
      proprietorLabel: "Proprietor:",
      addressLabel: "Address",
      mobileLabel: "Mobile",
      emailLabel: "Email",
      gstLabel: "GST No.",
      bankLabel: "Bank",
      whatsappBtn: "WhatsApp Enquiry",
      mapsBtn: "Open Google Maps",
      formTitle: "Submit a Job-Work Enquiry",
      formSub:
        "Share your component category and machining requirements. Our engineering team responds promptly via email or phone.",
      form: {
        name: "Name",
        namePlaceholder: "Your full name",
        company: "Company Name",
        companyPlaceholder: "Your company or firm name",
        email: "Email",
        emailPlaceholder: "you@company.com",
        phone: "Phone Number",
        phonePlaceholder: "+91 98XXX XXXXX",
        service: "Service Required",
        description: "Requirement Description",
        descriptionPlaceholder:
          "Specify part type, material, approximate batch quantity, or weekly job-work schedule...",
        submit: "Send Machining Enquiry",
        submitting: "Submitting Enquiry...",
        orCall: "Or call",
        whatsappFollowup: "Also share drawings directly on WhatsApp",
      },
    },
    footer: {
      intro:
        "Coimbatore-based manufacturer of precision engineering components serving automobile, valve, pump, and general industrial machining requirements.",
      quickNav: "Quick Navigation",
      services: "Machining Services",
      contactDetails: "Contact & Registered Details",
      gstLabel: "GST No.:",
      copyrightSuffix: "All rights reserved. Coimbatore, Tamil Nadu, India.",
      backToTop: "Back to Top",
    },
    pages: {
      about: {
        eyebrow: "About QUASAR AUTOMATION",
        title: "Precision Engineering Company in Coimbatore",
        description:
          "Led by proprietor M. Pandiaraj, QUASAR AUTOMATION delivers specialized CNC and VMC job-work machining from N.G.G.O. Colony Industrial Area, Coimbatore – 641022.",
        ctaTitle: "Explore Our Team & Shop-Floor Machinery",
        ctaSub:
          "Review our skilled CNC/VMC workforce or inspect our installed machining equipment.",
        ctaPrimary: "Meet Our Team",
        ctaSecondary: "View Machinery",
      },
      services: {
        eyebrow: "Applications & Services",
        title: "CNC & VMC Machining Services for Precision Components",
        description:
          "Dedicated job-work machining for automobile components, gate/check/globe/ball valve bodies, valve parts, pump components, and general industrial applications.",
        ctaTitle: "Ready to Schedule Weekly Job-Work Production?",
        ctaSub:
          "Share your component drawings and batch quantities with our Coimbatore engineering team.",
        ctaPrimary: "Contact Our Team",
        ctaSecondary: "Explore VMC Machines",
      },
      machinery: {
        eyebrow: "Machinery & Equipment",
        title: "FEELER VMP-40A, GLOBAL VMC 800 & Shop-Floor Assets",
        description:
          "Inspect actual company photographs and verified X/Y/Z axis travel specifications of our Vertical Machining Centers, 4th-axis rotary table, power stabilizer, surface table, and compressor.",
        ctaTitle: "Dimensional Inspection Supporting Every Machined Batch",
        ctaSub:
          "See all 13 measuring instruments used for component quality checks.",
        ctaPrimary: "View Quality Instruments",
      },
      quality: {
        eyebrow: "Quality Assurance",
        title: "Dimensional Measurement & Inspection Instruments",
        description:
          "Search and filter all 13 measuring instruments from DASQUA and SPT Metrology supporting component inspection and consistent quality checks at QUASAR AUTOMATION.",
        ctaTitle: "Need Precision Components Inspected to Drawing?",
        ctaSub:
          "Send your component specification or dimensional checklist to our team.",
        ctaPrimary: "Send Quality Enquiry",
      },
      team: {
        eyebrow: "Workforce & Leadership",
        title: "QUASAR AUTOMATION Technical Team",
        description:
          "A dedicated workforce of D.M.E. and I.T.I. qualified VMC programmers, setters, technicians, and operators led by proprietor M. PandiaRaj.",
        ctaTitle: "Partner With Our Engineering Team",
        ctaSub:
          "Speak directly with our VMC programming and customer support lead.",
        ctaPrimary: "Contact Us",
      },
      contact: {
        eyebrow: "Contact & Location",
        title: "Contact QUASAR AUTOMATION — Coimbatore",
        description:
          "Connect with our CNC & VMC job-work facility at SF No. 233/7B, SM Nagar, Site No. 62, Sri Mahalakshmipuram, Industrial Area, N.G.G.O. Colony, Coimbatore – 641022.",
      },
    },
  },
  ta: {
    brand: {
      name: "QUASAR AUTOMATION",
      tagline: "துல்லிய பொறியியல் உதிரிபாகங்கள் தயாரிப்பாளர்",
      specialization: "CNC & VMC ஜாப் ஒர்க் நிபுணர்கள்",
      locationShort: "கோயம்புத்தூர், தமிழ்நாடு",
    },
    nav: {
      home: "முகப்பு",
      about: "நிறுவனம்",
      services: "சேவைகள்",
      machinery: "இயந்திரங்கள்",
      quality: "தரக்கட்டுப்பாடு",
      team: "எங்கள் குழு",
      contact: "தொடர்பு",
      sendEnquiry: "விசாரணை அனுப்புக",
      downloadPdf: "நிறுவன விவரக்குறிப்பு (PDF)",
      requestQuote: "ஜாப் ஒர்க் விலைப்பட்டியல் கேட்க",
    },
    hero: {
      badge: "கோயம்புத்தூர், தமிழ்நாடு • CNC & VMC ஜாப் ஒர்க் நிபுணர்கள்",
      headlineLine1: "துல்லிய பொறியியல்.",
      headlineLine2: "அனுபவத்தால் வலிமையான சேவை.",
      supporting:
        "ஆட்டோமொபைல், வால்வ், பம்ப் மற்றும் பொது தொழிற்சாலை பயன்பாடுகளுக்கான துல்லிய CNC & VMC இயந்திர வேலைப்பாடு தீர்வுகள்.",
      ctaCapabilities: "எங்கள் சேவைகளைப் பார்க்க",
      ctaContact: "எங்கள் குழுவைத் தொடர்பு கொள்ள",
      ctaPdf: "நிறுவன PDF பதிவிறக்கம்",
      taglineLabel: "சிறப்பம்சம்:",
      visualNote: "3D VMC இயந்திர மாதிரி காட்சி",
      viewPhotos: "உண்மையான தொழிற்சாலை இயந்திரப் படங்களைக் காண்க",
      scroll: "கீழே செல்க",
      hudTitle: "3D VMC செயல்பாட்டு வரம்பு",
      hudSub: "மவுஸ் மூலம் நகர்த்திப் பார்க்கவும் • உண்மைப் படங்கள் கீழே",
    },
    stats: {
      items: [
        {
          id: "experience",
          value: 18,
          suffix: " ஆண்டுகள்",
          label: "நிறுவனர் அனுபவம்",
          detail: "CNC/VMC புரோகிராமிங், செட்டிங் மற்றும் துல்லிய உற்பத்தி அனுபவம்",
        },
        {
          id: "machines",
          value: 2,
          suffix: "",
          label: "VMC இயந்திரங்கள்",
          detail: "FEELER VMP-40A மற்றும் GLOBAL VMC 800 இயந்திரங்கள்",
        },
        {
          id: "facility",
          value: 850,
          suffix: " சதுர அடி",
          label: "தொழிற்சாலை கட்டிடம்",
          detail: "N.G.G.O. காலனி தொழிற்பேட்டை, கோயம்புத்தூர்",
        },
        {
          id: "power",
          value: 20,
          suffix: " HP",
          label: "மின் இணைப்பு",
          detail: "45 KVA சர்வோ ஸ்டெபிலைசருடன் கூடிய தொழிற்சாலை மின்சாரம்",
        },
      ],
    },
    about: {
      eyebrow: "நிறுவன அறிமுகம்",
      title: "18 ஆண்டு நேரடி இயந்திர அனுபவத்தின் அடிப்படையில் துல்லிய உற்பத்தி",
      intro:
        "QUASAR AUTOMATION என்பது கோயம்புத்தூரைத் தலைமையிடமாகக் கொண்ட துல்லிய பொறியியல் மற்றும் CNC/VMC ஜாப் ஒர்க் நிறுவனமாகும். நிறுவனர் M. பாண்டியராஜ் துல்லிய உதிரிபாகங்கள் தயாரிப்பு மற்றும் இயந்திர இயக்கத்தில் நீண்ட அனுபவம் கொண்டவர். தற்போது கோயம்புத்தூர் மற்றும் சுற்றுவட்டார ஜாப் ஆர்டர்களைச் செய்து வருவதுடன், சொந்த CNC உதிரிபாக உற்பத்திக்கும் விரிவாக்கம் செய்து வருகிறது.",
      expHeading: "நிறுவனரின் முந்தைய தொழிற்சாலை அனுபவம்",
      expSub: "கோயம்புத்தூர் மற்றும் மலேசியாவில் உள்ள துல்லிய பொறியியல் நிறுவனங்களில் பணியாற்றிய அனுபவம்:",
      expRecordPrefix: "அனுபவப் பதிவு",
      readMore: "நிறுவனம் பற்றி மேலும் அறிய",
      meetTeam: "எங்கள் குழுவைப் பார்க்க",
      cardEyebrow: "நிறுவன முக்கிய விவரங்கள்",
      labels: {
        businessName: "நிறுவனத்தின் பெயர்",
        proprietor: "நிறுவனர் / உரிமையாளர்",
        location: "அமைவிடம்",
        previousExperience: "முந்தைய அனுபவம்",
      },
      cardFooterNote: "சொந்த CNC உதிரிபாக உற்பத்தி விரிவாக்கம்",
      inspectMachinery: "இயந்திரங்களைப் பார்க்க →",
    },
    services: {
      eyebrow: "எங்கள் சேவைகள்",
      title: "பயன்பாடுகள் & துல்லிய இயந்திர சேவைகள்",
      subtitle:
        "சிறிய மற்றும் நடுத்தர அளவிலான (Small to Medium Batch) தொழிற்சாலை உதிரிபாக ஆர்டர்களுக்கான பிரத்யேக CNC மற்றும் VMC ஜாப் ஒர்க் சேவைகள்.",
      ctaQuote: "விலைப்பட்டியல் கேட்க",
      exploreDetails: "விவரங்களைப் பார்க்க",
      viewingDetails: "விவரம் திறந்துள்ளது",
      enquire: "தொடர்பு கொள்ள →",
      selectedEyebrow: "தேர்ந்தெடுக்கப்பட்ட சேவை விவரம்",
      coveredLabel: "உற்பத்தி செய்யப்படும் பாகங்கள் & பணிகள்",
      items: [
        {
          id: "automobile-components",
          title: "ஆட்டோமொபைல் உதிரிபாகங்கள் (Automobile Components)",
          shortDescription: "வாகன உதிரிபாகங்களுக்கான துல்லிய CNC & VMC இயந்திர வேலைப்பாடு.",
          detailedSummary:
            "வாடிக்கையாளர்களின் வரைபடம் மற்றும் அளவுத் தேவைகளுக்கு ஏற்ப சிறிய மற்றும் நடுத்தர அளவு ஆட்டோமொபைல் உதிரிபாகங்களைத் துல்லியமாகத் தயாரித்துத் தருகிறோம்.",
          machiningFocus: "VMC மில்லிங் & 4-வது அச்சு (Rotary) வேலைப்பாடு",
          applications: [
            "துல்லியமான CNC & VMC மில்லிங் பணிகள்",
            "UCAM 4th Axis ரோட்டரி டேபிள் மூலம் பல கோண இயந்திர வேலைப்பாடு",
            "டிஜிட்டல் ஹைட் கேஜ், மைக்ரோமீட்டர் மற்றும் போர் டயல் கேஜ் மூலம் தரப் பரிசோதனை",
          ],
        },
        {
          id: "valve-bodies",
          title: "வால்வ் பாடிகள் (Valve Bodies)",
          shortDescription: "கேட் (Gate), செக் (Check), குளோப் (Globe) மற்றும் பால் வால்வ் பாடிகள்.",
          detailedSummary:
            "கேட், செக், குளோப் மற்றும் பால் வால்வ் பாடிகளுக்குத் தேவையான துல்லியமான போர் (Bore) இணைப்பு மற்றும் ஃபிளேன்ஜ் (Flange) சமநிலை இயந்திர வேலைப்பாடு.",
          machiningFocus: "துல்லிய போர் & பல-பக்க வால்வ் பாடி இயந்திர வேலைப்பாடு",
          applications: [
            "கேட் வால்வ் பாடிகள் (Gate Valve Bodies)",
            "செக் வால்வ் பாடிகள் (Check Valve Bodies)",
            "குளோப் வால்வ் பாடிகள் (Globe Valve Bodies)",
            "பால் வால்வ் பாடிகள் (Ball Valve Bodies)",
          ],
        },
        {
          id: "valve-parts",
          title: "வால்வ் பாகங்கள் (Valve Parts)",
          shortDescription: "அடாப்டர், பொனெட் (Bonnet), வெட்ஜ் (Wedge), யோக் மற்றும் லேண்டர்.",
          detailedSummary:
            "கோயம்புத்தூர் வால்வ் தயாரிப்பு நிறுவனங்களுக்காக துல்லியமான வால்வ் துணைப் பாகங்கள் நிலையான தரத்துடன் தயாரிக்கப்படுகின்றன.",
          machiningFocus: "இணைப்புப் பரப்பு & துல்லிய புரொஃபைல் வேலைப்பாடு",
          applications: [
            "அடாப்டர் (Adapter)",
            "பொனெட் (Bonnet)",
            "வெட்ஜ் (Wedge)",
            "யோக் (Yoke)",
            "லேண்டர் (Lander)",
          ],
        },
        {
          id: "pump-components",
          title: "பம்ப் உதிரிபாகங்கள் (Pump Components)",
          shortDescription: "அனைத்து வகையான பம்ப் உதிரிபாகங்களுக்கான துல்லிய வேலைப்பாடு.",
          detailedSummary:
            "கோயம்புத்தூர் பம்ப் தொழிற்சாலைகளுக்கான அனைத்து பம்ப் பாகங்களும் வாராந்திர டெலிவரி அட்டவணையில் தரச் சோதனையுடன் தயாரிக்கப்படுகின்றன.",
          machiningFocus: "மையப் போரிங் (Concentric Boring) & ஃபேஸ் மில்லிங்",
          applications: [
            "பம்ப் ஹவுசிங், பிராக்கெட் மற்றும் கவர் பாகங்கள்",
            "துல்லியமான போர் மற்றும் மவுண்டிங் பரப்பு வேலைப்பாடு",
            "சிறிய மற்றும் நடுத்தர அளவு ஜாப் ஒர்க் உற்பத்தி",
          ],
        },
        {
          id: "general-industrial",
          title: "பொது தொழிற்சாலை பாகங்கள் (General Industrial)",
          shortDescription: "பொது தொழிற்சாலைகளுக்கான துல்லிய பொறியியல் இயந்திர வேலைப்பாடு.",
          detailedSummary:
            "வாடிக்கையாளர்களின் தொழில்நுட்ப வரைபடங்களுக்கு ஏற்ப தனிப்பயன் பிளாக்குகள், பிராக்கெட்டுகள், ஃபிக்சர்கள் மற்றும் பொறியியல் பாகங்கள்.",
          machiningFocus: "வரைபட அடிப்படையிலான தனிப்பயன் இயந்திர வேலைப்பாடு",
          applications: [
            "தொழிற்சாலை பிளாக்குகள் மற்றும் மவுண்டிங் பிளேட்டுகள்",
            "மாதிரி (Prototype) மற்றும் தொடர் வாராந்திர பேட்ச் உற்பத்தி",
            "தரச்சோதனைக்குப் பிறகு பாதுகாப்பான பேக்கிங் & டெலிவரி",
          ],
        },
      ],
    },
    machinery: {
      eyebrow: "எங்கள் இயந்திர வசதிகள்",
      title: "இயந்திரங்கள் & தொழிற்சாலை உபகரணங்கள்",
      subtitle:
        "எங்கள் தொழிற்சாலையில் நிறுவப்பட்டுள்ள VMC இயந்திரங்கள், 4-வது அச்சு ரோட்டரி டேபிள், 45 KVA சர்வோ ஸ்டெபிலைசர், சர்பேஸ் டேபிள் மற்றும் ஏர் கம்ப்ரசர் ஆகியவற்றின் உண்மையான புகைப்படங்கள்.",
      viewInstruments: "13 அளவீட்டு கருவிகளைப் பார்க்க",
      inspectBtn: "பெரிதாக்கிப் பார்க்க",
      tableTitle: "VMC இயந்திர அளவுகள் ஒப்பீட்டு அட்டவணை",
      tableSub: "நிறுவன விவரக்குறிப்பில் உள்ள உண்மையான X, Y, Z அளவுகள்",
      tableCta: "உதிரிபாக அளவு பற்றி பேச →",
      colMachine: "VMC இயந்திரம்",
      lightboxNote: "நிறுவன விவரக்குறிப்பில் உள்ள உண்மையான தொழிற்சாலை புகைப்படம்",
      items: [
        {
          id: "feeler-vmp-40a",
          category: "VMC இயந்திர மையம்",
          shortRole: "1000 × 520 × 505 mm செயல்பாட்டு வரம்பு கொண்ட முதன்மை VMC இயந்திரம்",
          highlights: [
            "X-அச்சு நகர்வு: 1000 mm",
            "Y-அச்சு நகர்வு: 520 mm",
            "Z-அச்சு நகர்வு: 505 mm",
            "துல்லிய CNC/VMC உதிரிபாக உற்பத்தி",
          ],
        },
        {
          id: "global-vmc-800",
          category: "VMC இயந்திர மையம்",
          shortRole: "800 × 550 × 550 mm செயல்பாட்டு வரம்பு கொண்ட VMC இயந்திரம்",
          highlights: [
            "X-அச்சு நகர்வு: 800 mm",
            "Y-அச்சு நகர்வு: 550 mm",
            "Z-அச்சு நகர்வு: 550 mm",
            "வால்வ், பம்ப் & ஆட்டோமொபைல் உற்பத்திக்கு ஏற்றது",
          ],
        },
        {
          id: "ucam-rotary-table",
          category: "ரோட்டரி அட்டவணை (4th Axis)",
          shortRole: "பல கோண VMC வேலைப்பாட்டிற்கான Ø250 mm 4th Axis ரோட்டரி டேபிள்",
          highlights: [
            "டேபிள் விட்டம்: Ø250 mm",
            "VMC-இல் பல பக்க இயந்திர வேலைப்பாடு வசதி",
            "மீண்டும் மீண்டும் கையால் பொருத்தும் நேரத்தைக் குறைக்கிறது",
          ],
        },
        {
          id: "servo-stabilizer-45-kva",
          category: "மின்சக்தி பாதுகாப்பு",
          shortRole: "CNC/VMC மின்னணு மற்றும் டிரைவ் பாதுகாப்பிற்கான 45 KVA சர்வோ ஸ்டெபிலைசர்",
          highlights: [
            "திறன்: 45 KVA",
            "20 HP தொழிற்சாலை மின் சுமையைச் சீராக வைத்திருக்கும்",
            "CNC ஸ்பிண்டில் & சர்வோ கட்டுப்பாட்டு பாதுகாப்பு",
          ],
        },
        {
          id: "surface-table-bench-center",
          category: "அளவீட்டுத் தளம்",
          shortRole: "அளவுச் சோதனைக்கான 1000 × 1000 × 150 mm SPT Metrology சர்பேஸ் டேபிள்",
          highlights: [
            "அளவு: 1000 × 1000 × 150 mm",
            "தயாரிப்பு: SPT Metrology",
            "சமநிலை, ரன்-அவுட் & உயர அளவீட்டுச் சோதனைக்கு உதவுகிறது",
          ],
        },
        {
          id: "air-compressor-7-5hp",
          category: "காற்று அழுத்த இயந்திரம்",
          shortRole: "VMC நியூமேட்டிக் மற்றும் சுத்திகரிப்பிற்கான 7.5 HP ஏர் கம்ப்ரசர்",
          highlights: [
            "மோட்டார் திறன்: 7.5 HP",
            "VMC டூல் கிளாம்பிங் மற்றும் காற்று பயன்பாட்டிற்குத் தொடர்ந்து காற்று வழங்கல்",
            "சுத்தமான தொழிற்சாலை செயல்பாட்டிற்கு உதவுகிறது",
          ],
        },
      ],
    },
    quality: {
      eyebrow: "தர உறுதி",
      title: "அளவுப் பரிசோதனை & அளவீட்டு கருவிகள்",
      subtitle:
        "ஒவ்வொரு உற்பத்தி பேட்சிலும் துல்லியமான அளவுப் பரிசோதனை மற்றும் தரச் சோதனைக்குப் பயன்படுத்தப்படும் 13 அளவீட்டு கருவிகள்.",
      ctaSubmit: "தரத் தேவைகளை அனுப்ப",
      searchPlaceholder: "கருவி, அளவு அல்லது தயாரிப்பு நிறுவனத்தைத் தேடுங்கள்...",
      showingPrefix: "காண்பிக்கப்படுவது",
      ofText: "/",
      instrumentsWord: "கருவிகள்",
      emptyText: "நீங்கள் தேடிய கருவி விவரம் இல்லை.",
      cols: {
        no: "எண்",
        instrument: "அளவீட்டு கருவி",
        category: "பிரிவு",
        range: "அளவு / வரம்பு",
        make: "நிறுவனம்",
        qty: "எண்ணிக்கை",
      },
      categories: {
        All: "அனைத்தும்",
        "Height & Surface Reference": "உயரம் & சர்பேஸ் தளம்",
        Calipers: "வெர்னியர் காலிபர்",
        "Outside Micrometers": "மைக்ரோமீட்டர்",
        "Bore Dial Gauges": "போர் டயல் கேஜ்",
        "Workholding & Alignment": "வி-பிளாக் & அமைப்பு",
      },
    },
    team: {
      eyebrow: "எங்கள் குழு & தொழிற்சாலை",
      title: "திறன்மிக்க CNC & VMC தொழில்நுட்பக் குழு",
      subtitle:
        "நம்பகமான உற்பத்தியை வழங்கும் அனுபவம் வாய்ந்த VMC புரோகிராமர், செட்டர், டெக்னீஷியன் மற்றும் ஆபரேட்டர்கள்.",
      qualificationLabel: "கல்வித் தகுதி:",
      proprietorBadge: "நிறுவனர்",
      experienceLabel: "தொழில் அனுபவம்",
      roles: {
        "m-pandiaraj": "VMC புரோகிராமர் / செட்டர்; வாடிக்கையாளர் ஆதரவு",
        "c-walter-vetrivel": "டெக்னீஷியன் (Technician)",
        "senthil-prabakaran": "ஆபரேட்டர் (Operator)",
        "surya-prakash": "ஆபரேட்டர் (Operator)",
        hariharan: "ஆபரேட்டர் (Operator)",
      },
      expTexts: {
        "m-pandiaraj": "18 ஆண்டுகள்",
        "c-walter-vetrivel": "5 ஆண்டுகள்",
        "senthil-prabakaran": "2 ஆண்டுகள்",
        "surya-prakash": "1 ஆண்டு",
        hariharan: "1 ஆண்டு",
      },
    },
    infrastructure: {
      eyebrow: "உட்கட்டமைப்பு & அமைவிடம்",
      title: "தொழிற்சாலை வசதிகள் & போக்குவரத்து இணைப்பு",
      subtitle:
        "கோயம்புத்தூர் N.G.G.O. காலனி தொழிற்பேட்டையில் மின்சாரம், தண்ணீர் மற்றும் நெடுஞ்சாலை வசதிகளுடன் கூடிய தொழிற்சாலை.",
      strategicEyebrow: "சிறந்த அமைவிடம்",
      strategicTitle: "கோயம்புத்தூர் தொழிற்பேட்டை இணைப்பு",
      strategicText:
        "தமிழ்நாட்டின் முக்கிய தொழில் நகரமான கோயம்புத்தூரில், கோயம்புத்தூர் சர்வதேச விமான நிலையத்திலிருந்து சுமார் 15 கி.மீ தொலைவிலும் தேசிய நெடுஞ்சாலைக்கு அருகிலும் எளிதான சரக்கு போக்குவரத்து வசதியுடன் அமைந்துள்ளது.",
      airportLabel: "விமான நிலைய தூரம்",
      airportValue: "~15 கி.மீ",
      airportSub: "கோயம்புத்தூர் சர்வதேச விமான நிலையத்திலிருந்து",
      items: [
        {
          id: "building",
          title: "சொந்த தொழிற்சாலை கட்டிடம்",
          description: "Quasar Automation கீழ் 850 சதுர அடி தொழிற்சாலை கட்டிடம்",
          metric: "850 ச.அடி",
        },
        {
          id: "power",
          title: "தொழிற்சாலை மின் இணைப்பு",
          description: "20 HP திறன் கொண்ட தொழிற்சாலை மின் இணைப்பு",
          metric: "20 HP",
        },
        {
          id: "water",
          title: "இருவழி தண்ணீர் வசதி",
          description: "போர்வெல் மற்றும் பஞ்சாயத்து குடிநீர் இணைப்பு",
          metric: "இரு இணைப்பு",
        },
        {
          id: "connectivity",
          title: "நெடுஞ்சாலை போக்குவரத்து",
          description: "உள்ளூர் மற்றும் தேசிய நெடுஞ்சாலைகளுடன் சிறந்த இணைப்பு",
          metric: "நெடுஞ்சாலை",
        },
      ],
    },
    strategy: {
      eyebrow: "வளர்ச்சி & செயல்பாடு",
      title: "வணிகத் திட்டம் & தரக் கொள்கை",
      subtitle:
        "சீரான தரம், ஒழுங்கமைக்கப்பட்ட பணியிடம் மற்றும் சரியான நேரத்தில் டெலிவரி செய்வதை நோக்கமாகக் கொண்ட வாராந்திர ஜாப் ஆர்டர் செயல்பாடு.",
      pillarsTitle: "முக்கிய செயல்பாட்டுத் தூண்கள்",
      pillars: [
        "சிறிய மற்றும் நடுத்தர அளவு ஆர்டர்களை இலக்காகக் கொள்ளுதல்",
        "சிக்கனமான மற்றும் அதிக உற்பத்தித் திறன் கொண்ட துல்லியத் தயாரிப்பு",
        "திறன்மிக்க பணியாளர்கள் மற்றும் அனுபவம் வாய்ந்த நிர்வாகம்",
        "சுத்தமான மற்றும் ஒழுங்கமைக்கப்பட்ட பணியிடம்",
        "தொடர்ச்சியான மற்றும் சரியான நேர வாடிக்கையாளர் டெலிவரி",
      ],
      policyTitle: "தரக் கொள்கை (Quality Policy)",
      policyQuote:
        "உயர் தரம், நம்பகத்தன்மை மற்றும் சிக்கனமான பொறியியல் தீர்வுகளை ஒவ்வொரு முறையும் சரியான நேரத்தில் வழங்கி வாடிக்கையாளர்களுக்கு முழுமையான திருப்தியை அளிப்பது.",
      ordersTitle: "தற்போதைய ஜாப் ஆர்டர்கள்",
      operationsSummary:
        "கோயம்புத்தூர் மற்றும் சுற்றுவட்டாரப் பகுதிகளில் உள்ள சிறிய மற்றும் நடுத்தர ஜாப் ஆர்டர்கள் வாராந்திர அட்டவணையில், வாடிக்கையாளர்களின் தொழில்நுட்பத் தேவைகளுக்கு ஏற்ப, பாதுகாப்பான மற்றும் சுத்தமான சூழலில் தயாரிக்கப்பட்டு தரமும் எண்ணிக்கையும் சரிபார்க்கப்பட்டு பேக்கிங் செய்து வழங்கப்படுகின்றன.",
    },
    contact: {
      eyebrow: "தொடர்பு கொள்ள",
      title: "தொடர்பு & ஜாப் ஒர்க் விசாரணை",
      subtitle:
        "சிறிய மற்றும் நடுத்தர அளவிலான CNC & VMC ஜாப் ஒர்க் ஆர்டர்களுக்கு கோயம்புத்தூர் N.G.G.O. காலனி தொழிற்பேட்டையில் உள்ள QUASAR AUTOMATION நிறுவனத்தைத் தொடர்பு கொள்ளவும்.",
      cardTitle: "தொடர்பு விவரங்கள்",
      proprietorLabel: "நிறுவனர்:",
      addressLabel: "முகவரி",
      mobileLabel: "தொலைபேசி",
      emailLabel: "மின்னஞ்சல் (Email)",
      gstLabel: "GST எண்",
      bankLabel: "வங்கி",
      whatsappBtn: "WhatsApp-இல் விசாரிக்க",
      mapsBtn: "Google Maps-இல் பார்க்க",
      formTitle: "ஜாப் ஒர்க் விசாரணை படிவம்",
      formSub:
        "உங்கள் உதிரிபாக வகை மற்றும் தேவையைப் பதிவிடுங்கள். எங்கள் பொறியியல் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.",
      form: {
        name: "உங்கள் பெயர்",
        namePlaceholder: "முழுப் பெயரை உள்ளிடவும்",
        company: "நிறுவனத்தின் பெயர்",
        companyPlaceholder: "உங்கள் நிறுவனப் பெயர்",
        email: "மின்னஞ்சல்",
        emailPlaceholder: "you@company.com",
        phone: "தொலைபேசி எண்",
        phonePlaceholder: "+91 98XXX XXXXX",
        service: "தேவையான சேவை",
        description: "தேவையின் விவரம்",
        descriptionPlaceholder:
          "பாகத்தின் வகை, பொருள் (Material), எண்ணிக்கை அல்லது வாராந்திர தேவை பற்றி குறிப்பிடவும்...",
        submit: "விசாரணையை அனுப்புக",
        submitting: "அனுப்பப்படுகிறது...",
        orCall: "அல்லது அழைக்கவும்",
        whatsappFollowup: "வரைபடங்களை நேரடியாக WhatsApp-இல் பகிரலாம்",
      },
    },
    footer: {
      intro:
        "ஆட்டோமொபைல், வால்வ், பம்ப் மற்றும் பொது தொழிற்சாலைகளுக்கான துல்லிய பொறியியல் உதிரிபாகங்கள் தயாரிக்கும் கோயம்புத்தூர் நிறுவனம்.",
      quickNav: "விரைவு இணைப்புகள்",
      services: "இயந்திர சேவைகள்",
      contactDetails: "தொடர்பு & பதிவு விவரங்கள்",
      gstLabel: "GST எண்:",
      copyrightSuffix: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. கோயம்புத்தூர், தமிழ்நாடு.",
      backToTop: "மேலே செல்க",
    },
    pages: {
      about: {
        eyebrow: "நிறுவனம் பற்றி",
        title: "கோயம்புத்தூரில் துல்லிய பொறியியல் நிறுவனம்",
        description:
          "நிறுவனர் M. பாண்டியராஜ் தலைமையில் கோயம்புத்தூர் N.G.G.O. காலனி தொழிற்பேட்டையில் செயல்படும் QUASAR AUTOMATION CNC & VMC ஜாப் ஒர்க் நிறுவனம்.",
        ctaTitle: "எங்கள் குழு மற்றும் இயந்திரங்களைப் பார்க்க",
        ctaSub:
          "எங்கள் திறன்மிக்க பணியாளர்கள் மற்றும் தொழிற்சாலை இயந்திர வசதிகளைப் பார்வையிடுங்கள்.",
        ctaPrimary: "எங்கள் குழு",
        ctaSecondary: "இயந்திரங்கள்",
      },
      services: {
        eyebrow: "பயன்பாடுகள் & சேவைகள்",
        title: "துல்லிய உதிரிபாகங்களுக்கான CNC & VMC இயந்திர சேவைகள்",
        description:
          "ஆட்டோமொபைல் பாகங்கள், வால்வ் பாடிகள், வால்வ் பாகங்கள், பம்ப் உதிரிபாகங்கள் மற்றும் பொது தொழிற்சாலை பாகங்களுக்கான ஜாப் ஒர்க் சேவை.",
        ctaTitle: "வாராந்திர ஜாப் ஒர்க் உற்பத்தியைத் தொடங்க தயாரா?",
        ctaSub:
          "உங்கள் உதிரிபாக வரைபடங்கள் மற்றும் தேவைகளை எங்கள் கோயம்புத்தூர் குழுவிடம் பகிருங்கள்.",
        ctaPrimary: "தொடர்பு கொள்ள",
        ctaSecondary: "VMC இயந்திரங்களைப் பார்க்க",
      },
      machinery: {
        eyebrow: "இயந்திரங்கள் & உபகரணங்கள்",
        title: "FEELER VMP-40A, GLOBAL VMC 800 & தொழிற்சாலை வசதிகள்",
        description:
          "எங்கள் Vertical Machining Centers (X/Y/Z அளவுகள்), 4th-axis ரோட்டரி டேபிள், சர்வோ ஸ்டெபிலைசர், சர்பேஸ் டேபிள் மற்றும் ஏர் கம்ப்ரசர் உண்மைப் படங்கள்.",
        ctaTitle: "ஒவ்வொரு உற்பத்தி பேட்சிற்கும் துல்லிய அளவீட்டு சோதனை",
        ctaSub: "தரப் பரிசோதனைக்குப் பயன்படுத்தப்படும் 13 அளவீட்டு கருவிகளைக் காண்க.",
        ctaPrimary: "தரக்கட்டுப்பாடு கருவிகள்",
      },
      quality: {
        eyebrow: "தர உறுதி",
        title: "அளவுப் பரிசோதனை & அளவீட்டு கருவிகள்",
        description:
          "DASQUA மற்றும் SPT Metrology ஆகியவற்றின் 13 அளவீட்டு கருவிகளைப் பிரிவு வாரியாகத் தேடிப் பார்க்கலாம்.",
        ctaTitle: "வரைபட அளவுகளுக்கு ஏற்ப தரச் சோதனை தேவையா?",
        ctaSub: "உங்கள் தொழில்நுட்பத் தேவைகளை எங்கள் குழுவிற்கு அனுப்புங்கள்.",
        ctaPrimary: "தர விசாரணை அனுப்புக",
      },
      team: {
        eyebrow: "பணியாளர்கள் & தலைமை",
        title: "QUASAR AUTOMATION தொழில்நுட்பக் குழு",
        description:
          "நிறுவனர் M. பாண்டியராஜ் தலைமையில் D.M.E. மற்றும் I.T.I. தகுதி பெற்ற அனுபவம் வாய்ந்த VMC புரோகிராமர், டெக்னீஷியன் மற்றும் ஆபரேட்டர்கள்.",
        ctaTitle: "எங்கள் பொறியியல் குழுவுடன் இணைந்து பணியாற்றுங்கள்",
        ctaSub: "VMC புரோகிராமிங் மற்றும் வாடிக்கையாளர் ஆதரவுக்காக நேரடியாகத் தொடர்பு கொள்ளவும்.",
        ctaPrimary: "தொடர்பு கொள்ள",
      },
      contact: {
        eyebrow: "தொடர்பு & முகவரி",
        title: "QUASAR AUTOMATION — கோயம்புத்தூர் தொடர்பு",
        description:
          "SF No. 233/7B, SM Nagar, Site No. 62, Sri Mahalakshmipuram, Industrial Area, N.G.G.O. Colony, Coimbatore – 641022.",
      },
    },
  },
} as const;

export function getTranslations(lang: Language) {
  return translations[lang];
}
