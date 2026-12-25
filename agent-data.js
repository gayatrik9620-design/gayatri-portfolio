// ===== MEET GAYATRI AI: KNOWLEDGE BASE (edit this file to update what the assistant says) =====
// k = words/phrases a visitor might type | a = answer | more = extra detail for "tell me more" | l = buttons [text, url] | next = follow-up questions to suggest
const AGENT_CONFIG = {
  name: "Gayatri AI",
  endpoint: "" // leave empty. Optional real-AI mode: see README (netlify/functions/ask.js)
};
const GITHUB = "https://github.com/gayatrik9620-design";
const LINKEDIN = "https://linkedin.com/in/gayatri-khatkale-642917378";
const EMAIL_LINK = "mailto:gayatrik9620@gmail.com";

const WELCOME = "Hi! I'm Gayatri's AI Portfolio Assistant. Welcome to her digital space! I can help you explore her background, technical skills, projects, experience and career goals. What would you like to know?";
const NOT_LISTED = "That information is not currently listed in Gayatri's portfolio. I can help with her education, skills, projects, internship experience or career goals instead.";
const NO_MORE = "That's everything currently listed in Gayatri's portfolio on this topic. You could ask about one of these:";

const SUGGESTIONS = [
  "Who is Gayatri?", "What are her technical skills?", "Tell me about her AI projects.", "Explain MedCheck AI.",
  "What internship experience does she have?", "What makes her a good candidate?", "What technologies is she currently learning?",
  "What are her career goals?", "Is she looking for internships?", "How can I contact her?"
];

const KB = [
 {id:"hi", k:["hi","hello","hey","namaste","good morning","good evening"],
  a:"Hello! Happy to help you get to know Gayatri. Pick a question below or type your own.", next:["Who is Gayatri?","What are her technical skills?","Explain MedCheck AI."]},
 {id:"thanks", k:["thanks","thank you","great","awesome","nice"],
  a:"You're welcome! Anything else you'd like to know about Gayatri?", next:["What makes her a good candidate?","How can I contact her?"]},
 {id:"intro", k:["who is","who are","introduce","about you","about yourself","about gayatri","tell me about gayatri","background","profile","overview"],
  a:"Gayatri Rajaram Khatkale is a third-year B.Tech Computer Engineering student at Matoshri Institute of Technology, affiliated with Dr. Babasaheb Ambedkar Technological University (DBATU), Maharashtra. She is interested in AI, Machine Learning, Generative AI, Data Science, Data Analytics and Agentic AI.",
  more:"She learns by building: she created MedCheck AI, a healthcare and wellness app, and completed a 2-month Applied AI Residency internship at Capabl India.",
  next:["What are her technical skills?","What internship experience does she have?","What are her career goals?"]},
 {id:"education", k:["education","study","studying","college","university","degree","qualification","btech","b.tech","dbatu","matoshri","graduat","which year","year of study","institute"],
  a:"Gayatri is a third-year B.Tech Computer Engineering student at Matoshri Institute of Technology, affiliated with Dr. Babasaheb Ambedkar Technological University (DBATU), Maharashtra. Her course runs 2024–2028.",
  next:["What are her technical skills?","What internship experience does she have?"]},
 {id:"skills", k:["skill","tech stack","technical","technologies","programming","expertise","proficien","know python","python","java","oop","sqlite","langchain","streamlit","gemini","git","tools","what can she do","what can you do"],
  a:"Gayatri's skills and learning areas:\n• Programming: Python, Java, Object-Oriented Programming\n• AI: Machine Learning fundamentals, Generative AI, Agentic AI, RAG\n• Frameworks & APIs: LangChain, Streamlit, Gemini API\n• Database: SQLite\n• Tools: Git and GitHub\nShe is at a learning, practical level and is still growing in these areas.",
  more:"She has used Python, Streamlit, LangChain, the Gemini API and SQLite together in her project MedCheck AI.",
  next:["Explain MedCheck AI.","What technologies is she currently learning?"]},
 {id:"medcheck", k:["medcheck","med check","aarogya","healthcare","wellness app","health app"],
  a:"MedCheck AI is a healthcare and wellness web application built with Python, Streamlit, LangChain, the Gemini API and SQLite. Its features include health-related insights, wellness recommendations and AI-powered assistance.",
  more:"Gayatri's contribution includes Python development, application development and AI integration. It is a learning project and not a substitute for professional medical advice.",
  l:[["MedCheck GitHub","https://github.com/gayatrik9620-design/Aarogya-AI"],["Live demo","https://aarogya-ai-utwy5ojhmnnvmwa8rcjehx.streamlit.app/"]],
  next:["Tell me about her AI projects.","What are her technical skills?","What makes her a good candidate?"]},
 {id:"projects", k:["project","projects","built","build","ai projects","what has she made","work samples"],
  a:"Gayatri has two projects:\n1. MedCheck AI: a healthcare and wellness web app built with Python, Streamlit, LangChain, Gemini API and SQLite.\n2. Personal Portfolio: an interactive developer portfolio showcasing her education, skills, projects, experience and professional journey.",
  more:"For MedCheck AI her contribution includes Python development, application development and AI integration.",
  l:[["GitHub profile",GITHUB]], next:["Explain MedCheck AI.","What internship experience does she have?"]},
 {id:"cert", k:["certificat","certification","credential","award","achievement"],
  a:"Gayatri holds an internship certificate for the 2-month Project-Based Applied AI Residency Internship from Capabl India (Agentic AI Saksham program), issued on 18 December 2026. No other certifications or awards are currently listed in her portfolio.",
  next:["What internship experience does she have?","What makes her a good candidate?"]},
 {id:"experience", k:["internship","experience","residency","capabl","saksham","worked","work history","completed","applied ai"],
  a:"Gayatri completed a 2-month project-based Applied AI Residency internship at Capabl India under the Agentic AI Saksham program.",
  more:"The experience focused on practical AI learning and project-based deliverables. Her internship certificate was issued on 18 December 2026 and notes that the project outcomes were aligned with the defined objectives and delivered to a high standard.",
  next:["Explain MedCheck AI.","Is she looking for internships?","What makes her a good candidate?"]},
 {id:"seeking", k:["looking for","open to","seeking","available","availability","opportunit","hiring","vacancy","remote"],
  a:"Yes, Gayatri is looking for internship opportunities in AI/ML, Generative AI and Data Science, where she can learn, contribute and grow through real-world projects. Her resume notes that she is open to remote internships.",
  next:["What internship experience does she have?","How can I contact her?"]},
 {id:"why", k:["why should","why hire","good candidate","makes her","stand out","unique","what value","strengths","strength","good at","personality","qualit","describe her","describe yourself"],
  a:"Gayatri is creative, curious, ambitious and always learning. She turns ideas into working projects: she built MedCheck AI with Python, Streamlit, LangChain, Gemini and SQLite, and she completed a project-based Applied AI Residency at Capabl India. She is honest about being early in her career and focused on growing fast.",
  next:["Explain MedCheck AI.","What technologies is she currently learning?","How can I contact her?"]},
 {id:"learning", k:["learning","currently","exploring","rag","agentic","llm","upskill","next step"],
  a:"Gayatri is currently learning and exploring Retrieval-Augmented Generation (RAG), Agentic AI and Large Language Models, along with Machine Learning fundamentals and Generative AI.",
  next:["What are her career goals?","What are her technical skills?"]},
 {id:"goals", k:["goal","goals","career","future","ambition","dream","five years","5 years","where do you see","interests","interested"],
  a:"Gayatri's career interests are Artificial Intelligence, Machine Learning, Generative AI, Data Science, Data Analytics and Agentic AI. Her goal is to build practical skills by creating meaningful projects and gaining real-world experience, turning curiosity into useful technology.",
  next:["Is she looking for internships?","What technologies is she currently learning?"]},
 {id:"contact", k:["contact","email","mail","reach","linkedin","github","connect","get in touch","social","message her"],
  a:"You can connect with Gayatri here:",
  l:[["LinkedIn",LINKEDIN],["GitHub",GITHUB],["Email",EMAIL_LINK]], next:["Is she looking for internships?","Who is Gayatri?"]},
 {id:"resume", k:["resume","cv","curriculum"],
  a:"You can download Gayatri's resume here.", l:[["Download resume","Gayatri_Khatkale_Resume.pdf"]], next:["How can I contact her?"]}
];
