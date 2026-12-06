import img from '../assets/YOUTH/5.jpeg';
import img4 from '../assets/blind/1.jpeg';
import img6 from '../assets/Edobest/4.jpeg'
import img7 from '../assets/seg/1.webp'
import img1 from '../assets/ng/2.webp'
import img2 from '../assets/iom/1.webp'
import img5 from '../assets/idice/3.jpeg'
import img3 from "../assets/royal/1.jpeg"
import img8 from "../assets/edoinnovates/1.png"


// Single source of truth for the Work section cards AND the navbar "Work" dropdown.
export const WORK_ITEMS = [
  ,
  {
    title: 'IDICE South-South Skills-to-Jobs Programme',
    description: "The IDICE South-South Skills-to-Jobs Programme is a Federal Government digital and creative skills initiative targeting 50,000 beneficiaries across six South-South states, including Bayelsa.",
    period: 'Oct 2026 — Present',
    src: img5,
    link: '/idice'
  },
  {
    title: 'Tech4Youth | GIZ Digital Transformation Center Nigeria',
    description: "Jobina leads career readiness and employer linkage for 200 participants in the first Tech4Youth Edo cohort, helping them build portfolios and prepare for interviews.",
    period: 'Oct 2026 — Dec 2026',
    src: img3,
    link: '/tech4youth'
  },
  {
    title:       'Youth Digital Talent Pipeline',
    description: "A robust, multi-track pipeline for young talent, combining programming, data analytics, design and digital entrepreneurship skills, built for scale and sustained impact across Nigeria, shaping tomorrow's digital economy workforce.",
    period:      '2019 — PRESENT',
    src: img,
    link: '/youth',
  },
  {
    title:       'Edo Startup Grants',
    description: "A partnership with CcHUB and the Gates Foundation linking Edo State's government and startup ecosystem, selecting 50 local startups across two tracks and awarding US$760,000 in equity-free grants for digital solutions.",
    period:      '2023 — 2024',
    src: img8,
    link: '/edo-innovates',
  },
  {
    title:       'Tech Inclusion — Training for the the Visually Impaired',
    description: 'An adaptive, accessibility-first ICT programme designed specifically for blind and visually impaired learners, removing barriers and opening pathways into the digital economy.',
    period:      '2021',
    src: img4,
    link: '/tech_inclusion_for_the_blind',
  },
  {
    title:       'EDOBEST',
    description: "Edo Basic Education Sector and Skills Transformation Operation provided strategic leadership for curriculum and programme implementation for the digital skills component of the World Bank-funded BESSTO programme.",
    period:      '2018-2024',
    src: img6,
    link: '/edobessto',
  },
  {
    title:       'Sustainable E-Commerce For Growth',
    description: "The Centre for Digital Business and E-Commerce Skills is an EdoJobs and GIZ initiative at the Edo Innovation Hub, equipping MSMEs with e-commerce skills.",
    period:      '2026',
    src: img7,
    link: '/se4g',
  },
  {
    title:       'EdoCARES (NG-CARES) Programme',
    description: "The NG-CARES is a $750 million World Bank-funded  Programme that addressed COVID-19's socio-economic impact across Nigeria, implemented in Edo State through EdoCARES to support livelihoods and recovery.",
    period:      '2022',
    src: img1,
    link: '/ng_cares',
  },
  {
    title:       'IOM-EdoJobs Business Digitalisation Training for Returned Migrants',
    description: "The IOM-EdoJobs Business Digitalisation Training was implemented by the IOM in partnership with EdoJobs to support returned migrants in Edo State.",
    period:      '2022',
    src: img2,
    link: '/international_organization_for_migration',
  }
];
