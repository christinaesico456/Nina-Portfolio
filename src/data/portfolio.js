export const portfolioData = {
  personal: {
    name: "Nina",
    fullName: "Christina M. Esico",
    shortName: "Nina Esico",
    role: "Computer Science Student",
    tagline: "Aspiring Software Engineer | with Specialization in Intelligent Systems",
    // Rotating words shown in the hero
    roles: ["Frontend Developer", "AI Explorer", "UI/UX Enthusiast", "Problem Solver"],
    availability: "Available for OJT / Internship",
    profileImage: "/profile.webp",
    resumeUrl: "/Esico_Resume.pdf",
    facebook: "https://www.facebook.com/nina.esico/",
    instagram: "https://www.instagram.com/nnaasco/",
    email: "christinaesico456@gmail.com",
    github: "https://github.com/christinaesico456",
    linkedin: "https://www.linkedin.com/in/christina-esico-5b066b394/",
  },
  about: {
    introduction: `I'm a 3rd-year Computer Science student passionate about creating efficient,
 user-centered software solutions. My journey in programming has taught me that great code
 isn't just about syntax—it's about solving real problems and continuous learning.`,
    highlights: [
      "Strong foundation in Python",
      "Experience with Front-End web development",
      "Quick learner with a collaborative mindset",
      "Willingness to take on challenges and adapt to new technologies"
    ],
    learning: [
      "Advanced Vue.js patterns",
      "Full-stack development",
      "Artificial Intelligence",
      "System Design"
    ],
    interests: [
      "Software Development",
      "Artificial Intelligence",
      "Web Development",
      "UI/UX Design"
    ]
  },
  skills: {
    "Programming Languages": [
      "Python",
      "Java",
      "JavaScript",
      "SQL",
      "HTML",
      "CSS",
      "Tailwind CSS"
    ],
    "Frameworks & Libraries": [
      "Vue.js",
      "React",
      "Django",
      "Flask",
      "Vite"
    ],
    "Developer Tools": [
      "Git & GitHub",
      "Visual Studio",
      "MySQL Workbench",
      "Firebase",
      "Vercel",
      "MS Access",
      "Railway"
    ],
    "Multimedia Tools": [
      "Figma",
      "Canva",
      "Capcut"
    ]
  },
  projects: [
    {
      id: 1,
      title: "Bean There",
      description: "A web-based application that promotes and showcases different cafés in Dasmariñas, Cavite.",
      tech: ["Vue.js", "Tailwind CSS", "Django", "MySQL"],
      problem: "Locals and students needed a simple way to discover and explore cafés nearby without cluttered interfaces.",
      github: "https://github.com/yourusername/project",
      demo: "",
      featured: true
    },
    {
      id: 2,
      title: "VeriFeed: A Real-Time Deepfake Video Detector on Facebook",
      description: "Browser extension designed for real-time deepfake video detection on Facebook.",
      tech: ["Python", "Flask", "Vue.js", "Tailwind CSS", "MySQL"],
      problem: "Users needed a way to identify manipulated videos on social media in real time without leaving the platform.",
      github: "https://github.com/yourusername/project",
      featured: true
    },
    {
      id: 3,
      title: "Mooji: Gamified Health Tracking App",
      description: "Figma prototype for a gamified health tracking app. Presented at Fresh START Hackathon at De La Salle University-Dasmariñas.",
      tech: ["Figma"],
      problem: "Students needed a fun, engaging way to track daily health habits without feeling overwhelmed.",
      github: "https://github.com/yourusername/project",
      featured: true
    }
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science with Specialization in Intelligent Systems",
      school: "De La Salle University-Dasmariñas",
      period: "2023 - Present (Expected 2027)",
      achievements: [
        "Dean's List (2023-Present)",
        "Relevant Coursework: Data Structures, Algorithms, Software Engineering, Machine Learning, Natural Language Processing, Computer Vision, Object-Oriented Programming, Java Programming, Web Development"
      ]
    }
  ],
  certifications: [
    {
      name: "JavaScript Essentials 1",
      issuer: "CISCO Networking Academy",
      date: "May 2025",
      image: "/certificates/cert-javascript.jpg"
    },
    {
      name: "Hackathon Participation",
      issuer: "Fresh START: Sustainable for a Renewable Technology",
      date: "Nov 2024",
      image: "/certificates/cert-hackathon.jpg"
    },
    {
      name: "International Conference on Artificial Intelligence 2026",
      issuer: "De La Salle University - Dasmariñas",
      date: "Feb 2026",
      image: "/certificates/cert-icai.jpg"
    },
    {
      name: "Introduction to Modern AI",
      issuer: "CISCO Networking Academy",
      date: "Feb 2026",
      image: "/certificates/cert-modern-ai.jpg"
    },
    {
      name: "AI Ready ASEAN – AI Learning Modules (12 hrs)",
      issuer: "ASEAN Foundation / Google.org",
      date: "May 2026",
      image: "/certificates/cert-asean.jpg"
    }
  ]
}
