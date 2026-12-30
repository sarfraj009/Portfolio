// Netlify Edge Function — JSON API endpoint serving portfolio data
// Route: GET /api/portfolio
// Optional query param: ?section=profile|skills|projects|education|achievements|contact

const PORTFOLIO_DATA = {
  profile: {
    name: "Sarapharaj Ansari",
    role: "B.Tech CSE Student & Full-Stack / Frontend Developer",
    location: "Lucknow, Uttar Pradesh, India",
    cgpa: 7.9,
    email: "sarfraj07202@gmail.com",
    phone: "+91 9682920950",
    github: "https://github.com/sarfraj009",
    linkedin: "https://www.linkedin.com/in/sarapharaj-ansari-516725331",
    resumeUrl: "/Sarapharaj_Ansari_Resume.pdf",
  },
  skills: {
    coreProgramming: ["Java", "OOP", "Data Structures & Algorithms", "Problem Solving"],
    frontend: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Design"],
    emerging: ["Artificial Intelligence", "Machine Learning Basics"],
    tools: ["Git", "GitHub", "VS Code", "IntelliJ"],
  },
  projects: [
    {
      name: "AI-Interview-Platform",
      category: "Full-Stack · AI",
      language: "JavaScript",
      description:
        "Full-stack AI interview & recruitment platform with speech synthesis/recognition, 5-dimension answer evaluation using Google Gemini AI, and PDF/DOCX resume ATS parsing.",
      tech: ["React 18", "Spring Boot", "Java 17", "MongoDB", "Gemini AI"],
      githubUrl: "https://github.com/sarfraj009/AI-Interview-Platform",
      liveUrl: "https://backend-production-19dbd7b7.up.railway.app",
    },
    {
      name: "Eventora — Event Booking",
      category: "Full-Stack · MERN",
      language: "JavaScript",
      description:
        "Full-stack MERN event booking & management platform with JWT/bcrypt authentication, role-based access, organizer dashboards, and free/paid event booking management.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      githubUrl: "https://github.com/sarfraj009/Event-Booking-",
      liveUrl: "https://eventora-frontend-production-a45fb21c.up.railway.app",
    },
    {
      name: "House Price Prediction Pro",
      category: "Machine Learning",
      language: "Python",
      description:
        "Interactive ML dashboard comparing Random Forest, Gradient Boosting, Decision Tree & Linear Regression with feature importance, property comparison, EMI calculator, and PDF reports.",
      tech: ["Python", "Streamlit", "Scikit-learn", "ML"],
      githubUrl: "https://github.com/sarfraj009/House-Price-Prediction",
      liveUrl: "https://house-price-prediction-vbdn.onrender.com",
    },
    {
      name: "Spam Email Detection",
      category: "NLP · Classification",
      language: "Python",
      description:
        "Streamlit & ML system classifying Spam vs Not Spam emails using TF-IDF unigram/bigram features, Naive Bayes, Logistic Regression & Random Forest with confidence scores and analytics.",
      tech: ["Python", "Streamlit", "NLP", "TF-IDF"],
      githubUrl: "https://github.com/sarfraj009/spam-email-detection",
      liveUrl: "https://spam-email-detection-kalpana.streamlit.app/",
    },
    {
      name: "Stock Price Prediction",
      category: "Time-Series · ML",
      language: "Python",
      description:
        "ML web app predicting next-day closing stock prices from historical Yahoo Finance data using moving-average features and Random Forest Regression with MAE, RMSE & R² evaluation.",
      tech: ["Python", "Streamlit", "Yahoo Finance", "Random Forest"],
      githubUrl: "https://github.com/sarfraj009/stock_price_prediction",
      liveUrl: "https://stock-price-prediction-sarfraj.streamlit.app/",
    },
  ],
  education: [
    {
      period: "2023 — Present",
      institution: "Bansal Institute of Engineering and Technology",
      degree: "B.Tech — Computer Science & Engineering",
      location: "Lucknow, UP",
      score: "CGPA: 7.9 / 10",
    },
    {
      period: "Before 2023",
      degree: "Senior Secondary Education (12th)",
      stream: "Science (PCM + Computer Science)",
      location: "Kushinagar, UP",
    },
    {
      period: "Before 2021",
      degree: "Secondary School Education (10th)",
      stream: "General Studies",
      location: "Deoria, UP",
    },
  ],
  achievements: [
    {
      title: "Academic Excellence",
      detail: "Maintained a consistent CGPA of 7.9 / 10 throughout the B.Tech program.",
    },
    {
      title: "Self-Driven Learning",
      detail: "Proactively learning Artificial Intelligence and Machine Learning beyond the curriculum.",
    },
  ],
  contact: {
    email: "sarfraj07202@gmail.com",
    phone: "+91 9682920950",
    location: "Lucknow, Uttar Pradesh, India",
    github: "https://github.com/sarfraj009",
    linkedin: "https://www.linkedin.com/in/sarapharaj-ansari-516725331",
  },
};

const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "Content-Type",
};

export default async (request, context) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(request.url);
  const section = url.searchParams.get("section")?.toLowerCase();

  if (section) {
    if (!(section in PORTFOLIO_DATA)) {
      return Response.json(
        {
          error: "Invalid section parameter",
          availableSections: Object.keys(PORTFOLIO_DATA),
        },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    return Response.json(
      {
        section,
        data: PORTFOLIO_DATA[section],
      },
      { headers: CORS_HEADERS }
    );
  }

  return Response.json(
    {
      ...PORTFOLIO_DATA,
      meta: {
        timestamp: new Date().toISOString(),
        visitorRegion: context.geo?.city
          ? `${context.geo.city}, ${context.geo.country?.name ?? ""}`.trim()
          : context.geo?.country?.name ?? null,
        availableSections: Object.keys(PORTFOLIO_DATA),
      },
    },
    { headers: CORS_HEADERS }
  );
};

export const config = {
  path: "/api/portfolio",
  method: ["GET", "OPTIONS"],
};
