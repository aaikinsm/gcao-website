export type PartnerItem = {
  name: string;
  detail: string;
  href?: string;
  logo?: string;
  featured?: boolean;
};

export type PartnerGroup = {
  id: string;
  label: string;
  items: PartnerItem[];
};

export const siteContent = {
  orgName: "Ghanaian-Canadian Association of Ontario",
  orgShort: "GCAO",
  tagline: "Strengthening Ghanaian-Canadian communities across Ontario",
  subtagline:
    "Social, cultural, and educational programs serving our community since the 1970s.",
  mission:
    "To enhance the living standards of Ghanaian-Canadians in Ontario through social, cultural, and educational programs, and through other diaspora initiatives.",
  contact: {
    address: "10 Belfield Rd, Toronto M9W 4J1",
    hours: "11AM – 4PM (EST), Monday – Friday",
    phone: "1-416-243-2003",
    email: "info@gcaocanada.org",
    social: [
      { label: "Facebook", href: "https://www.facebook.com/GCAOpage" },
      { label: "Instagram", href: "https://www.instagram.com/gcaocanada/" },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCOIhKjf9Bjr-j8vJsJbFTwA" },
    ],
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Events", href: "#events" },
    { label: "News", href: "#news" },
    { label: "Get Involved", href: "#get-involved" },
    { label: "Contact", href: "#contact" },
  ],
  pillars: [
    {
      title: "Programs",
      description:
        "Homework Club, immigration & settlement support, seniors programs, and health education for all ages.",
      icon: "programs",
    },
    {
      title: "Advocacy",
      description:
        "Community voice, diaspora initiatives, and civic engagement that represent Ghanaian-Canadians across Ontario.",
      icon: "advocacy",
    },
    {
      title: "Volunteer",
      description:
        "Join GCAO's volunteer network and help support programs at the Resource Hub and across the community.",
      icon: "volunteer",
    },
  ],
  featuredProgram: {
    title: "GCAO Homework Club",
    description:
      "Free after-school academic support for children in need. Our Homework Club is now open and helps youth build confidence, skills, and community connections.",
    cta: "Learn More",
  },
  featuredEvent: {
    title: "GCAO Homework Club Launch",
    date: "Ongoing. Register now",
    location: "Resource Hub, 65 Mayall Ave, North York",
    description:
      "We invite children in need of academic support to join our free Homework Club program at the GCAO Resource Hub.",
  },
  news: [
    {
      title: "Ghanaian Community Comes Together for Life-Saving Prostate Cancer Screening",
      category: "Community",
      excerpt:
        "Prostate cancer remains one of the most common cancers affecting men, and research continues to show that Black men, including Ghanaian-Canadians, face elevated risk.",
      tag: "Health",
    },
    {
      title: "Emancipation Month: Continental Africa-Sankofa",
      category: "Events",
      excerpt:
        "As August is Emancipation Month, we closed the month with 'Continental Africa-Sankofa', a free community celebration of heritage and resilience.",
      tag: "Culture",
    },
    {
      title: "Resource Hub Programs Update",
      category: "Programs",
      excerpt:
        "Youth & Adult programs, Homework Club, Women Support, Men Engagement, and Seniors services continue at our Resource Hub.",
      tag: "Programs",
    },
  ],
  placeholders: [
    { label: "Resource Hub exterior, 65 Mayall Ave", aspect: "wide" },
    { label: "Community event / cultural celebration", aspect: "square" },
    { label: "Homework Club / youth program", aspect: "square" },
    { label: "Seniors program / intergenerational gathering", aspect: "wide" },
    { label: "Volunteer team / staff at work", aspect: "square" },
  ],
  stats: [
    { value: "50+", label: "Years serving the community" },
    { value: "6+", label: "Active programs" },
    { value: "1", label: "Community Resource Hub" },
    { value: "1000s", label: "Families supported annually" },
  ],
  about: {
    intro: "Who we are, who we serve, and the work that holds Ghanaian-Canadian communities together.",
    mission:
      "GCAO strengthens the wellbeing of Ghanaian-Canadians across every generation, through trusted social, cultural, educational, and health programs, and advocates for the community as one unified voice.",
    vision:
      "A thriving, sustainable, and connected Ghanaian-Canadian community that belongs, contributes, and leads across Ontario and Canada, with support and opportunity for every generation.",
    whatWeDo:
      "GCAO is a non-profit umbrella for Ghanaian-Canadian people, faith groups, professionals, and community organizations in the Greater Toronto Area.",
    history:
      "GCAO began in the 1970s as Ghanaians arrived in Canada to study and work. The association grew to support newcomers in school and careers, and still does today.\n\nWe partner with community agencies and all levels of government on social policy and programs that improve daily life for Ghanaian residents in Canada.",
    values: [
      {
        name: "Community",
        text: "We serve one another, across generations and associations.",
      },
      {
        name: "Heritage",
        text: "We carry Ghanaian identity and pride into Canadian life.",
      },
      {
        name: "Wellbeing",
        text: "We support the whole person: health, dignity, and belonging.",
      },
      {
        name: "Excellence",
        text: "We hold ourselves to high standards in how we deliver and steward.",
      },
      {
        name: "Collaboration",
        text: "We build with partners, funders, and the wider community.",
      },
    ],
    teamGroups: [
      {
        id: "executive",
        label: "Executive Board",
        columns: 3,
        members: [
          {
            name: "Emmanuel Duodu",
            role: "President",
            image: "/images/team/emmanuel-duodu.jpeg",
            alt: "Portrait of Emmanuel Duodu, GCAO President",
          },
          {
            name: "Juliet Opoku",
            role: "Vice President",
            image: "/images/team/juliet-opoku.jpeg",
            alt: "Portrait of Juliet Opoku, GCAO Vice President",
          },
          {
            name: "Felix S. Agbogah",
            role: "Financial Secretary",
            image: "/images/team/felix-agbogah.jpg",
            alt: "Portrait of Felix S. Agbogah, GCAO Financial Secretary",
          },
          {
            name: "Larry Kutuadu",
            role: "Treasurer",
            image: "/images/team/larry-kutuadu.jpg",
            alt: "Portrait of Larry Kutuadu, GCAO Treasurer",
          },
          {
            name: "Emmanuel Quaye",
            role: "External Outreach Director",
            image: "/images/team/emmanuel-quaye.jpg",
            alt: "Portrait of Emmanuel Quaye, GCAO External Outreach Director",
          },
          {
            name: "Maureen Djokoto",
            role: "Executive Secretary",
            image: "/images/team/maureen-boateng.jpg",
            alt: "Portrait of Maureen Djokoto, GCAO Executive Secretary",
          },
          {
            name: "Joachim Duodu",
            role: "Technology Director",
            image: "/images/team/joachim-duodu.jpg",
            alt: "Portrait of Joachim Duodu, GCAO Technology Director",
          },
          {
            name: "Mr. Abeiku Van-dyke",
            role: "Assistant Organizing Secretary",
            image: "/images/team/abeeku-van-dyke.jpeg",
            alt: "Portrait of Abeiku Van-dyke, GCAO Assistant Organizing Secretary",
          },
        ],
      },
      {
        id: "advisory",
        label: "Advisory Board",
        layout: "list" as const,
        columns: 4,
        members: [
          { name: "Dr. Victor Awafo", role: "Chairman" },
          { name: "Nana Aframea" },
          { name: "Alhaji Toloba" },
          { name: "Nana Yaw Richie" },
          { name: "Prince Gbeklui" },
          { name: "Theresa Awuni" },
          { name: "Joseph Ntow-Duku" },
          {
            name: "Kingsley Eyiah",
            image: "/images/team/joseph-kingsley-eyiah.jpeg",
            alt: "Portrait of Kingsley Eyiah, GCAO Advisory Board member",
          },
          { name: "John Anati" },
          { name: "Appiah Kubi" },
          { name: "Nana Fosu" },
          { name: "Eugene Kotey" },
          { name: "Nana Anokye" },
          { name: "Rita Appiah" },
          { name: "Ray Ansah" },
          { name: "Dr. Addai Smith" },
        ],
      },
      {
        id: "wings",
        label: "Wing and Programme Leaders",
        columns: 2,
        members: [
          {
            name: "Maud Cole Tutu",
            role: "Women’s Wing Leader",
            image: "/images/team/maud-cole.jpeg",
            alt: "Portrait of Maud Cole Tutu, GCAO Women’s Wing Leader",
          },
          { name: "Liz Okai", role: "Assistant Women’s Wing Leader" },
          {
            name: "Mrs. Felicia Botchway",
            role: "Seniors’ Wing Leader",
            image: "/images/team/felicia-botchway.jpeg",
            alt: "Portrait of Felicia Botchway, GCAO Seniors’ Wing Leader",
          },
          { name: "Mrs. Christiana Nuamah", role: "Assistant Seniors’ Wing Leader" },
          { name: "Joe Kingsley Eyiah", role: "Education and Homework Club Leader" },
          { name: "Evelyn Boachie", role: "Assistant Education and Homework Club Leader" },
          { name: "Kwame Anane Frimpong", role: "Men’s Wing Leader" },
          {
            name: "Michael Ampah Baiden",
            role: "Youth and Young Adult Leader",
            image: "/images/team/michael-ampah-baiden.jpg",
            alt: "Portrait of Michael Ampah Baiden, GCAO Youth and Young Adult Leader",
          },
          {
            name: "Naomi Apenteng",
            role: "Welfare Wing Leader",
            image: "/images/team/naomi-apenteng.jpeg",
            alt: "Portrait of Naomi Apenteng, GCAO Welfare Wing Leader",
          },
          { name: "Mr. Nii Odoi Yemoh", role: "Chamber of Commerce (GCCC) Wing Leader" },
        ],
      },
      {
        id: "staff",
        label: "Staff and Consultant",
        columns: 3,
        members: [
          { name: "Joana Gyimah", role: "Office Manager" },
          { name: "Daniella Tibill", role: "Office Assistant" },
          {
            name: "Mary Akuamoah-Boateng",
            role: "Consultant",
            image: "/images/team/mary-akuamoah-boateng.jpeg",
            alt: "Portrait of Mary Akuamoah-Boateng, GCAO Consultant",
          },
        ],
      },
    ],
    projects: [
      {
        title: "Homework Club",
        description:
          "Free after-school academic support for children. The club builds confidence, skills, and community connection at the Resource Hub.",
        cta: "Support youth learning",
      },
      {
        title: "Resource Hub",
        description:
          "Keep programs, tutoring, settlement support, and community space open at 10 Belfield Rd.",
        cta: "Donate to the Hub",
      },
      {
        title: "Community campaigns",
        description:
          "Heritage celebrations, health screenings, and World Cup–year community events that bring Ghanaian-Canadians together.",
        cta: "Fuel the next campaign",
      },
    ],
  },
  programsPage: {
    intro:
      "Social, cultural, educational, and wellness programs serving Ghanaian-Canadians across Ontario, from after-school learning to seniors, family wings, mental health training, and diaspora advocacy.",
    education: {
      title: "Education and mentorship",
      eyebrow: "Education",
      summary:
        "Learning and mentorship for elementary to high school students aged 6 to 18, led by registered and retired teachers and experienced community members. The Homework Club is one part of this work: after-school support alongside mentorship, summer programs, and cultural learning.",
      context:
        "Nearly 50% of Ontario students have failed to meet standards in math and English on EQAO assessments. This program supports working parents and new immigrant families who may face economic or language barriers.",
      mission:
        "To develop a creative, respectful, and intellectual learning environment for the Ghanaian-Canadian community, and to empower young leaders to mentor and assist the next generation.",
      offers: [
        "Homework support",
        "Mentorship",
        "Summer camp",
        "Language and cultural education",
        "Seminars and educational opportunities",
      ],
      schedule: "Every Sunday afternoon from 3:30 p.m. to 5:00 p.m.",
      contact: "asp@gcaocanada.org",
      contactLabel: "Mr. Eyiah",
      image: "/images/programs/homework-club.jpg",
      alt: "Students writing together at a classroom table",
    },
    community: {
      title: "Youth · Seniors · Women · Men",
      eyebrow: "Community wings",
      summary:
        "Four interconnected wings keep Ghanaian-Canadian families supported across generations: leadership for youth, connection for seniors, empowerment for women, and fellowship for men.",
      groups: [
        {
          id: "youth",
          title: "Youth & Young Adults",
          summary:
            "GCAO’s Youth Wing elevates and inspires young people to act as positive change agents in local communities.",
          highlights: [
            "Youth Leadership Summit workshops",
            "Mentorship for ages 18–29",
            "Leadership, entrepreneurship & identity seminars",
            "Scholarships for students of Ghanaian heritage",
          ],
          image: "/images/programs/youth-young-adults.jpg",
          alt: "GCAO youth and young adults holding Taste of Ghana flyers",
        },
        {
          id: "seniors",
          title: "Golden Ages Seniors",
          summary:
            "A community-based program for Ghanaian-Canadian seniors 65+ that promotes active aging, reduces isolation, and strengthens social connection. It engages 400+ seniors with support from the Ontario Seniors Community Grant Program.",
          highlights: [
            "Virtual fitness, Zumba & fall-prevention classes",
            "Health education on chronic disease and wellness",
            "Social engagement and community connection",
            "Culturally relevant lifelong learning",
          ],
          image: "/images/programs/seniors.jpg",
          alt: "GCAO seniors program participants",
        },
        {
          id: "women",
          title: "Women’s Program",
          summary:
            "A community-centered initiative empowering women and girls through culturally responsive spaces for connection, learning, and resources that support personal, professional, and family well-being.",
          highlights: [
            "Health, wellness & self-care",
            "Financial literacy & economic empowerment",
            "Leadership and mentorship",
            "Gender-based violence awareness",
          ],
          image: "/images/programs/womens-program.jpg",
          alt: "GCAO women’s program members on a boat outing",
        },
        {
          id: "men",
          title: "Men’s Group",
          summary:
            "A safe space where Ghanaian and non-Ghanaian men of all ages discuss, learn, teach, mentor each other, and build community.",
          highlights: [
            "Mental health and complete well-being",
            "Financial education and professional networks",
            "Passing culture and tradition to youth",
            "Marriage and relationships conversations",
          ],
          image: "/images/programs/mens-group.jpeg",
          alt: "GCAO Men’s Group gathering",
        },
      ],
    },
    health: {
      title: "Health & wellness",
      eyebrow: "Mental Health First Aid",
      summary:
        "Mental Health First Aid for Africans in the Diaspora builds capacity among Black Canadians and African diaspora communities through culturally focused MHFA courses and training.",
      context:
        "Mental health supports are often the least available resources for African immigrants. Incorporating culture into MHFA increases uptake and helps communities address unique barriers to care.",
      definition:
        "Mental Health First Aid is a course like First Aid and CPR. It teaches people how to assist someone in a mental health crisis, and it includes certification from the Mental Health Commission of Canada.",
      highlights: [
        "Substance use and first aid for overdose",
        "Depression, bipolar disorder, and first aid for suicidal behavior",
        "Anxiety and first aid for panic attacks and acute stress",
        "Psychotic disorders and first aid for psychotic episodes",
        "Training for communities across Canada, starting with Vancouver, Calgary, Toronto, and Montreal",
      ],
      contacts: [
        { name: "Mary Akuamoah-Boateng", email: "vp@gcaocanada.org" },
        { name: "Noah Boakye-Yiadom", email: "noah@bynconsults.com" },
      ],
      image: "/images/programs/health.jpg",
      alt: "Mental Health First Aid training with GCAO participants",
    },
    dett: {
      title: "Diaspora Engagement Think Tank (DETT)",
      eyebrow: "Advocacy",
      summary:
        "DETT is a non-profit, voluntary organization anchored under GCAO in Toronto that promotes critical analysis of policies and community challenges, and advocacy to support Ghanaian-Canadians in Canada or wishing to return to Ghana.",
      mission:
        "Voice of the Ghanaian-Canadian community in developing policies and partnering with governments, professional, and business groups to meet community challenges.",
      vision:
        "To be recognized by Ghanaian-Canadians in the diaspora as serving their interests in advocacy on community challenges.",
      membership:
        "A constituted body of subject-matter experts from academia, industry, and community organizations, by special invitation from the GCAO executive board.",
      benefits: [
        "Close knowledge gaps that block equitable policy for Ghanaian-Canadian communities",
        "Advocate for diaspora interests with governments and partners",
        "Network with think tanks in Canada and beyond",
        "Collate ideas and develop policies for Canadian–Ghanaian challenges",
      ],
      image: "/images/programs/dett.jpg",
      alt: "Ghanaian-Canadian Diaspora Engagement Think Tank logo",
    },
    chamber: {
      title: "Ghanaian-Canadian Chamber of Commerce",
      eyebrow: "Chamber of Commerce",
      summary:
        "A voluntary, non-profit organization anchored under GCAO that promotes business, trade, tourism, and investment between Canada and Ghana through networking, advocacy, partnership, and education.",
      mission:
        "To assemble a platform for professionals and business entrepreneurs in the Ghanaian community in Canada, so they can address business and public issues, create opportunities, and take part in economic growth in Ghana and Canada.",
      vision:
        "To build capacity, stir interest, and open opportunities for Ghanaian-Canadians, and to foster trade and investment between Canada and Ghana. The Chamber aims to bring together other Africa-affiliated chambers around a shared economic vision.",
      values:
        "Respect, honesty, trust, transparency, inclusiveness, excellence, quality, and accountability to members and the communities served.",
      membership:
        "Open to any professional, organization, or association involved in business, trade, and commerce with an interest in the socio-economic wellbeing of Ghanaians in Canada and Ghana.",
      benefits: [
        "A professional and business networking platform",
        "Access to the Diaspora Engagement Think Tank skills bank",
        "An exclusive member directory",
        "Mentorship for youth and new business entrepreneurs",
        "Free advertisement in GCCC newsletters and on the website",
        "A point of contact for investment in Ghana and for Ghanaian professionals in Canada",
      ],
    },
  },
  faq: {
    intro:
      "Short answers about GCAO, the Resource Hub, programs, and how to take part.",
    groups: [
      {
        id: "about",
        label: "About",
        items: [
          {
            question: "What is GCAO?",
            answer:
              "The Ghanaian-Canadian Association of Ontario is a non-profit for Ghanaian-Canadians in Ontario. It began in the 1970s and still runs social, cultural, educational, and health programs.",
          },
          {
            question: "Who can take part?",
            answer:
              "GCAO serves families and community groups across generations in the Greater Toronto Area and across Ontario, including people, faith groups, professionals, and community organizations.",
          },
        ],
      },
      {
        id: "visit",
        label: "Visit",
        items: [
          {
            question: "Where is the Resource Hub, and when is it open?",
            answer:
              "The Resource Hub is at 10 Belfield Rd, Toronto M9W 4J1. It is open Monday to Friday, 11AM–4PM (EST).",
          },
          {
            question: "How do I reach the desk?",
            answer: "Call 1-416-243-2003 or write to info@gcaocanada.org.",
            links: [{ label: "Contact", href: "/contact" }],
          },
        ],
      },
      {
        id: "programs",
        label: "Programs",
        items: [
          {
            question: "What programs do you run?",
            answer:
              "Programs include the Homework Club, youth and young adults, Golden Ages seniors, women’s and men’s programs, health and wellness, the Diaspora Engagement Think Tank, and the Ghanaian-Canadian Chamber of Commerce.",
            links: [{ label: "Programs", href: "/programs" }],
          },
          {
            question: "Is the Homework Club free?",
            answer:
              "Yes. The Homework Club is free after-school academic support for children at the Resource Hub.",
          },
        ],
      },
      {
        id: "involved",
        label: "Get involved",
        items: [
          {
            question: "How do I volunteer?",
            answer:
              "Offer your time through the volunteer form. GCAO needs help with events, children’s programs, heritage programs, and communications.",
            links: [{ label: "Volunteer", href: "/get-involved#volunteer" }],
          },
          {
            question: "How do I become a member?",
            answer:
              "Leave your details on the membership form. GCAO will tell you how to join when membership opens.",
            links: [{ label: "Membership", href: "/get-involved#membership" }],
          },
          {
            question: "How can I donate?",
            answer: "Donate to keep the Resource Hub and its programs open.",
            links: [{ label: "Donate", href: "/donate" }],
          },
          {
            question: "Where do I find events and news?",
            answer: "Upcoming gatherings are on the events page. Stories and publications are on the news page.",
            links: [
              { label: "Events", href: "/events" },
              { label: "News", href: "/news" },
            ],
          },
        ],
      },
    ],
  },
  partners: {
    title: "Partners & Funders",
    intro:
      "GCAO works with funders, health centres, community groups, faith communities, and media.",
    groups: [
      {
        id: "funders",
        label: "Funders",
        items: [
          {
            name: "Public Health Agency of Canada",
            detail: "Funded Mental Health First Aid for Africans in the Diaspora (2022–24).",
            href: "https://www.canada.ca/en/public-health.html",
            featured: true,
          },
          {
            name: "Employment and Social Development Canada",
            detail:
              "Supporting Black Communities Initiative grant for GCAO Virtual Capacity for Social Intervention Programs (2021–22).",
            href: "https://www.canada.ca/en/employment-social-development.html",
          },
          {
            name: "New Horizons for Seniors Program",
            detail: "Seniors programming through the Golden Ages wing.",
            href: "https://www.canada.ca",
          },
          {
            name: "Canadian Heritage",
            detail: "Multiculturalism Program grant.",
            href: "https://www.canada.ca/en/canadian-heritage.html",
          },
          {
            name: "Government of Ontario, Seniors Community Grant",
            detail: "Seniors programming.",
            href: "https://www.ontario.ca",
          },
          {
            name: "City of Toronto",
            detail: "Funding for health and wellbeing programming.",
            href: "https://www.toronto.ca",
          },
          {
            name: "United Way Greater Toronto",
            detail: "Funded newcomer support.",
            href: "https://www.unitedwaygt.org",
            logo: "/images/partners/united-way.png",
            featured: true,
          },
          {
            name: "Canadian Women's Foundation",
            detail: "Funding for women's programming.",
            href: "https://www.canadianwomen.org",
            logo: "/images/partners/womens-foundation.png",
            featured: true,
          },
        ],
      },
      {
        id: "health",
        label: "Health partners",
        items: [
          {
            name: "Rexdale Community Health Centre",
            detail: "Long-standing health education partner. Co-delivered the BWELL Health Fairs.",
            href: "https://rexdalechc.com",
            logo: "/images/partners/rexdale.png",
            featured: true,
          },
          {
            name: "Black Health Alliance",
            detail: "Health education partner.",
            href: "https://blackhealthalliance.ca",
            logo: "/images/partners/black-health-alliance.png",
          },
          {
            name: "The Walnut Foundation",
            detail:
              "Co-delivered 2025 prostate cancer education and two free PSA screening clinics, with about 200 men screened.",
            href: "https://thewalnutfoundation.com",
            logo: "/images/partners/walnut.png",
            featured: true,
          },
          {
            name: "Princess Margaret Cancer Centre",
            detail: "Co-delivered the 2025 PSA screening clinics with The Walnut Foundation.",
            href: "https://www.uhn.ca",
          },
          {
            name: "Afri-Can FoodBasket",
            detail: "Health education and community food partner.",
            href: "https://africanfoodbasket.ca",
            logo: "/images/partners/african-foodbasket.png",
          },
          {
            name: "TAIBU Community Health Centre",
            detail: "A past health partner of GCAO.",
            href: "https://taibuchc.ca",
            logo: "/images/partners/taibu.png",
          },
          {
            name: "Black Mental Health Canada",
            detail: "A past health partner of GCAO.",
            href: "https://www.blackmentalhealth.ca",
            logo: "/images/partners/black-mental-health.png",
          },
        ],
      },
      {
        id: "community",
        label: "Community and sector partners",
        items: [
          {
            name: "Network for the Advancement of Black Communities",
            detail: "A past community partner of GCAO.",
            href: "https://networkabc.ca",
            logo: "/images/partners/nabc.png",
          },
          {
            name: "African Canadian Social Development Council",
            detail: "GCAO is a member organization.",
            href: "https://acsdc.ca",
            logo: "/images/partners/acsdc.png",
          },
          {
            name: "Alliance of Ghanaian-Canadian Associations",
            detail: "National alliance of Ghanaian associations.",
            href: "https://alliancegca.org",
            logo: "/images/partners/agca.png",
            featured: true,
          },
          {
            name: "Ghana High Commission, Ottawa",
            detail: "Long-standing collaboration on community and diaspora events.",
            href: "https://ottawa.mfa.gov.gh",
            featured: true,
          },
        ],
      },
      {
        id: "faith",
        label: "Faith and hometown partners",
        items: [
          {
            name: "United Brong Ahafo Associations of Ontario",
            detail: "Community partner.",
          },
          {
            name: "Mfantseman Cultural Association of Toronto",
            detail: "Community partner.",
          },
          {
            name: "Ghanaian Presbyterian Church of Toronto",
            detail: "Long-time host of GCAO community meetings.",
            href: "https://www.ghpresby.com",
            logo: "/images/partners/ghpresby.png",
            featured: true,
          },
          {
            name: "Apostles' Continuation Church",
            detail: "Long-time host of GCAO community meetings.",
            href: "https://accihq.org",
            logo: "/images/partners/acci.png",
          },
          {
            name: "Ghana Methodist Church of Toronto",
            detail: "Hosted GCAO's 2019 Heritage Centre fundraiser.",
            href: "https://www.gmct-ca.org",
            logo: "/images/partners/gmct.png",
          },
          {
            name: "The Church of Pentecost (Toronto)",
            detail: "Community and faith partner.",
            href: "https://pentecost.ca",
          },
          {
            name: "Zumunta",
            detail: "Muslim community partner.",
            href: "https://www.facebook.com/ZUMUNTAOFCANADA",
          },
          {
            name: "Ghanaian Ministerial Fellowship of Toronto",
            detail: "Community and faith partner.",
            href: "https://ghanaianministerialfellowship.com",
            logo: "/images/partners/ministerial.png",
          },
          {
            name: "Living Word Assembly of God Church",
            detail: "Community and faith partner.",
            href: "https://livingwordag.org",
            logo: "/images/partners/living-word.png",
          },
        ],
      },
      {
        id: "media",
        label: "Media",
        items: [
          {
            name: "Ghanaian News",
            detail: "Long-running coverage of GCAO events.",
            href: "https://ghanaiannews.ca",
            logo: "/images/partners/ghanaian-news.png",
          },
        ],
      },
    ] satisfies PartnerGroup[] as PartnerGroup[],
  },
  mentalHealth: {
    eyebrow: "Mental Health",
    title: "Mental Health First Aid for Africans in the Diaspora",
    intro:
      "Culturally focused Mental Health First Aid for Black Canadians and African diaspora communities across Canada.",
    inquiry: { label: "Make an inquiry", email: "vp@gcaocanada.org" },
    image: "/images/programs/health.jpg",
    alt: "Mental Health First Aid training with GCAO participants",
    video: {
      youtubeId: "l04MCXXURBk",
      heading: "Message from Vice President of GCAO, Mary Akuamoah-Boateng",
      title: "MH COVID Project Profile | Ghanaian Canadian Association of Ontario",
    },
    overview: {
      id: "overview",
      label: "Overview",
      paragraphs: [
        "The number of immigrants in Canada from Africa grew from 2004 to 2014, with more than 30,000 new immigrants settling in the country every year (Martel and D’Aoust, 2016). African and Caribbean communities across Canada have continued to grow.",
        "Many of these newcomers turn to country-specific associations for support. Mental health services are often the least available and least accessible resources for immigrants from Africa, where those supports were minimal or did not exist.",
        "This program builds capacity among Black Canadians and African diaspora communities through culturally focused Mental Health First Aid (MHFA) courses. The goal is to have trainers in every Canadian community that has an African Canadian association or agency. The first cities are Vancouver, Calgary, Toronto, and Montreal, where those associations are already well established.",
        "Conversation and education about mental health remain difficult in many African communities because of stigma and superstition. As a result, many people do not get timely, appropriate support.",
        "COVID-19 made this worse. More people have been living with depression, anxiety, and bipolar disorder, and some of that strain has led to abuse and violence in the community.",
        "Teaching MHFA with an understanding of culture helps more people accept support and gives communities a practical way to address barriers of access and knowledge.",
      ],
    },
    training: {
      id: "training",
      label: "Training",
      definition:
        "Mental Health First Aid is a training course, similar to First Aid and CPR. It gives people the knowledge and skills to assist someone in a mental health crisis, and it includes certification from the Mental Health Commission of Canada.",
      topics: [
        "Substance use and first aid for overdose",
        "Depression, bipolar disorder, and first aid for suicidal behavior",
        "Anxiety and first aid for panic attacks and acute stress",
        "Psychotic disorders and first aid for psychotic episodes",
      ],
    },
    reasons: {
      id: "why",
      label: "Why take part",
      items: [
        "Support the mental wellbeing of members dealing with stress, anxiety, substance use, and depression. These issues affect how people show up at work and in community life, and the training equips leaders to recognize distress and offer initial support.",
        "Reduce stigma by encouraging open conversations about mental health, so people feel able to talk about what they are facing and get support.",
        "Learn to notice early signs and respond promptly, before a smaller problem becomes a severe one.",
        "Build awareness and resilience that lead to better mental health.",
        "Contribute to wider community efforts to improve mental health awareness and support.",
      ],
    },
    resources: {
      id: "resources",
      label: "Resources",
      title: "Find a mental health provider",
      body: "To find a provider, or to hear when the next course runs, contact the trainers below.",
    },
    contact: {
      id: "contact-trainers",
      label: "Contact",
      intro: "To take part in GCAO Mental Health First Aid training, or to find out more, contact:",
      people: [
        { name: "Mary Akuamoah-Boateng", email: "vp@gcaocanada.org" },
        { name: "Noah Boakye-Yiadom", email: "noah@bynconsults.com" },
      ],
    },
  },
};
