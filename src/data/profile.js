export const profileData = {
  name: "Swetha Enjapuri",
  primaryHeadline: "Software Engineer | Java Full Stack Developer",
  status: "Computer Science and Engineering student and aspiring Software Engineer.",
  email: "swetha.enjapuri@gmail.com",
  phone: "8309640270",
  resumeUrl: "https://flowcv.com/resume/qac1s59e5il0",
  socials: {
    github: "https://github.com/YOUR_USERNAME", // Placeholder
    linkedin: "https://linkedin.com/in/YOUR_USERNAME", // Placeholder
    leetcode: "https://leetcode.com/YOUR_USERNAME", // Placeholder
    codechef: "https://codechef.com/users/YOUR_USERNAME" // Placeholder
  },
  heroIntro: "I am a Computer Science Engineering student focused on software engineering and Java full-stack development, with practical experience building backend services, REST APIs, database-driven applications, and Machine Learning solutions.",
  rotatingPhrases: [
    "Building scalable software.",
    "Designing reliable backend systems.",
    "Turning ideas into working products."
  ],
  about: {
    story: "As a Computer Science and Engineering student, I have built a strong foundation in software engineering and Java Full Stack development. My passion lies in creating robust backend services, designing efficient REST APIs, and managing database-driven applications. I thrive on problem-solving and continuous learning, constantly exploring new technologies from Spring Boot to Machine Learning. Whether building web applications or training AI models, my goal is to turn complex ideas into practical, reliable, and scalable technology solutions.",
    cards: [
      {
        title: "Software Development",
        description: "Java, Spring Boot, REST APIs",
        icon: "code"
      },
      {
        title: "Backend & Databases",
        description: "MySQL, MongoDB",
        icon: "database"
      },
      {
        title: "AI & Machine Learning",
        description: "Python, Scikit-learn, Pandas, NumPy",
        icon: "cpu"
      },
      {
        title: "Development Tools",
        description: "Git, GitHub, Postman, Eclipse, STS",
        icon: "tool"
      }
    ]
  },
  skills: {
    "Programming Languages": ["Java", "Python"],
    "Frontend": ["HTML", "CSS", "JavaScript", "React", "Vite"],
    "Backend": ["Spring Boot", "Flask", "REST APIs"],
    "Databases": ["MySQL", "MongoDB"],
    "Machine Learning": ["Scikit-learn", "Pandas", "NumPy"],
    "Tools": ["Git", "GitHub", "Postman", "Eclipse", "STS", "Maven"],
    "Security": ["Spring Security", "JWT"]
  },
  experience: [
    {
      role: "Java Full Stack Development Intern",
      company: "Value Laden, Hyderabad",
      duration: "May 2026",
      responsibilities: [
        "Completed a project-based Java Full Stack Development internship.",
        "Strengthened Core Java and Object-Oriented Programming knowledge.",
        "Worked with backend development and full-stack application architecture.",
        "Developed and tested RESTful APIs using Postman.",
        "Validated request/response workflows and HTTP status codes.",
        "Used Git and GitHub for version control.",
        "Worked with database operations.",
        "Applied debugging techniques to improve functionality and code quality."
      ]
    }
  ],
  projects: [
    {
      id: "codenest",
      title: "CodeNest",
      subtitle: "Gamified Learning Platform for Data Structures & Algorithms",
      technologies: ["Java 17", "Spring Boot", "Spring Security", "MongoDB", "JWT", "REST APIs", "Three.js", "Vite", "Git", "Postman", "Maven"],
      description: "A comprehensive learning platform designed to make Data Structures and Algorithms engaging through gamification and interactive visualizations.",
      features: [
        "Developed secure backend services and built 15+ RESTful APIs.",
        "Implemented JWT-based authentication using Spring Security.",
        "Integrated MongoDB and managed 8+ collections for user data and game progress.",
        "Implemented comprehensive CRUD operations.",
        "Validated APIs thoroughly using Postman and managed version control with Git."
      ],
      architecture: ["Frontend", "REST API", "Spring Boot", "Spring Security", "JWT", "MongoDB"],
      github: "https://github.com/YOUR_USERNAME/codenest", // Placeholder
      demo: "", // Placeholder
      type: "Full Stack"
    },
    {
      id: "mediai",
      title: "MediAI",
      subtitle: "AI-Powered Medical Risk Classification Platform",
      technologies: ["Python", "Flask", "Scikit-learn", "MySQL", "Pandas", "NumPy", "HTML", "CSS", "JavaScript", "PyMySQL", "Matplotlib", "Plotly", "REST API", "Git"],
      description: "An intelligent web application that evaluates health risk classifications using multiple machine learning models.",
      features: [
        "Built ML models using Random Forest, Decision Tree, and SVM to generate consensus risk predictions.",
        "Generated confidence scores and provided personalized health recommendations.",
        "Implemented prediction history tracking and secure authentication with password hashing.",
        "Added password reset functionality and emergency contact email alerts.",
        "Built a modular and scalable backend architecture."
      ],
      architecture: ["User", "Web Interface", "Flask API", "ML Models", "Consensus Prediction", "MySQL"],
      mlModels: ["Random Forest", "Decision Tree", "SVM"],
      disclaimer: "This project is intended for educational and research purposes and does not replace professional medical diagnosis or advice.",
      github: "https://github.com/YOUR_USERNAME/mediai", // Placeholder
      demo: "", // Placeholder
      type: "Machine Learning"
    }
  ],
  certifications: [
    {
      title: "AWS Cloud Business Applications",
      organization: "EduSkills",
      type: "Virtual Internship",
      date: "July–September 2025",
      link: ""
    },
    {
      title: "AWS IoT Cloud Engineer Virtual Internship",
      organization: "EduSkills",
      type: "Virtual Internship",
      date: "October–December 2025",
      link: ""
    },
    {
      title: "Introduction to Machine Learning",
      organization: "NPTEL",
      type: "Course",
      date: "January–April 2026",
      link: ""
    }
  ],
  education: [
    {
      degree: "B.Tech — Computer Science and Engineering",
      institution: "Narsimha Reddy Engineering College, Hyderabad",
      duration: "2023 – Present",
      score: "Current CGPA: 7.8"
    },
    {
      degree: "Intermediate",
      institution: "Sri Chaitanya Junior Kalasala, Hyderabad",
      duration: "2021 – 2023",
      score: "Percentage: 86%"
    }
  ],
  codingProfiles: {
    leetcode: {
      stats: "40+ coding problems solved",
      topics: ["Arrays", "Strings", "Basic Data Structures", "Algorithms"]
    },
    codechef: {
      description: "Regularly participate in coding contests to develop algorithmic thinking and time-efficient coding skills."
    }
  },
  stats: [
    { value: "2", label: "Featured Projects" },
    { value: "15+", label: "REST APIs in CodeNest" },
    { value: "8+", label: "MongoDB Collections" },
    { value: "40+", label: "LeetCode Problems" },
    { value: "3", label: "Machine Learning Models in MediAI" }
  ]
};
