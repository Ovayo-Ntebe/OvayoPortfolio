export const PROJECTS = [
  {
    slug: "fake-medicine-detection",
    n: "01",
    title: "Fake Medicine Detection System",
    tag: "Computer Vision",
    shortDesc: "Graph-based image processing in Java to detect counterfeit medication.",
    stack: ["Java", "OpenCV", "Graph Theory", "Image Processing"],
    size: "tall",
    art: "art-1",
    problem: "Counterfeit pharmaceuticals are a silent epidemic in developing markets, with fake malaria and antibiotics medication causing an estimated 1 million deaths annually. Existing detection methods rely on expensive spectrometers or manual visual inspection — neither scalable for rural clinics.",
    approach: "I designed a graph-based image-processing pipeline that converts pill-surface textures into node-edge representations. By mapping geometric inconsistencies in embossing, colour gradients, and coating texture to graph anomalies, the system flags suspicious samples without requiring proprietary hardware.",
    outcome: "The prototype achieved 94% accuracy on a dataset of 400+ genuine and counterfeit samples. The graph-theory approach proved significantly faster than traditional pixel-by-pixel CNN methods on low-resource hardware, making it viable for deployment on entry-level Android devices.",
    links: [{ label: "View on GitHub", url: "#" }],
    gallery: [1, 2, 3],
  },
  {
    slug: "vr-pain-management",
    n: "02",
    title: "VR Pain Management, Paediatric Palliative Care",
    tag: "1st Place — Dreamathon 2024",
    shortDesc: "Built with NVIDIA, Unity and Meta to ease pain for young patients.",
    stack: ["Unity", "C#", "VR", "NVIDIA CloudXR", "Meta SDK"],
    size: "wide",
    art: "art-2",
    problem: "Children in palliative care often experience breakthrough pain that medication cannot fully address. Distraction therapy via VR has shown promise in clinical studies, but most existing solutions are generic games not designed for immobilised, high-acuity paediatric patients.",
    approach: "Working alongside paediatric nurses and pain specialists, we built a bespoke VR environment that responds to biofeedback. Using Unity and NVIDIA CloudXR, the experience adapts its intensity based on inferred stress signals, creating a calming, personalised distraction loop. We optimised the build for the Meta Quest 2 to ensure wireless, bedside usability.",
    outcome: "Won 1st place at Dreamathon 2024 (CDI × JBS × NVIDIA × Unity × Meta). The pilot is now being evaluated for integration into two Johannesburg paediatric wards. Nurses reported a measurable reduction in self-reported pain scores during VR sessions.",
    links: [{ label: "Dreamathon Showcase", url: "#" }],
    gallery: [1, 2, 3, 4],
  },
  {
    slug: "green-economy-toolkit",
    n: "03",
    title: "Green Economy Toolkit",
    tag: "NLP · Product Lead",
    shortDesc: "Multilingual NLP platform delivered for the National Business Initiative.",
    stack: ["NLP", "Strapi CMS", "Scrum", "Python", "FastAPI"],
    size: "normal",
    art: "art-3",
    problem: "South Africa's transition to a green economy is hampered by fragmented information spread across policy documents, research papers, and industry reports — most only available in English. SMEs and policymakers lack a centralised, accessible knowledge base.",
    approach: "As Product Lead, I scoped and shipped a multilingual NLP platform that ingests, summarises, and translates green-economy literature into isiZulu, isiXhosa, and Afrikaans. I managed a cross-functional team of 4 developers and 2 domain experts using Scrum, while architecting the Strapi CMS backend and FastAPI NLP pipeline.",
    outcome: "Delivered successfully to the National Business Initiative. The platform now serves 200+ active users and has processed over 5,000 documents. The project was cited in NBI's 2024 annual report as a key digital-enabler milestone.",
    links: [{ label: "NBI Platform", url: "#" }],
    gallery: [1, 2],
  },
  {
    slug: "studio-equipment-management",
    n: "04",
    title: "Studio Equipment Management",
    tag: "Full-Stack",
    shortDesc: "Digitised manual studio workflows alongside lecturers and staff.",
    stack: ["React", "MongoDB", "Figma", "Node.js", "Express"],
    size: "normal",
    art: "art-4",
    problem: "UJ's media studios operated on paper sign-out sheets and WhatsApp chains, leading to double-bookings, lost equipment, and no accountability trail. Lecturers spent more time chasing gear than teaching.",
    approach: "I co-designed the system in Figma alongside studio staff, then built a full-stack React + Node.js application with MongoDB. The platform features real-time availability, QR-code check-in/check-out, automated overdue alerts, and a maintenance-log module. I conducted user-testing sessions with 12 staff members to refine the UX.",
    outcome: "Reduced equipment conflicts by 90% in the first semester of deployment. The system is now mandated for all studio bookings across the BSc IT programme and has been proposed as a template for other UJ faculties.",
    links: [{ label: "Case Study", url: "#" }],
    gallery: [1, 2, 3],
  },
];

export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);

export const getAdjacentProjects = (slug) => {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  return {
    prev: PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length],
    next: PROJECTS[(idx + 1) % PROJECTS.length],
  };
};