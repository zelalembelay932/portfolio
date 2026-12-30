export const portfolioKnowledge = `
Zelalem Belay is an AI-powered full-stack application developer and WordPress developer based in Adama, Oromia, Ethiopia.

Verified professional capabilities:
- Frontend: HTML5, CSS3, JavaScript ES6+, React, Vite, Bootstrap, React Hooks, React Router, responsive design, UI/UX design.
- Backend: Node.js, Express.js, REST APIs, authentication, JWT, middleware, API integration, Python, Flask, PHP, web application development.
- Databases: MySQL, SQL, relational database design, schema optimization, data integration.
- AI: Google Gemini API integration, AI application development, RAG, vector embeddings, semantic search, face recognition, OpenCV, attendance systems.
- WordPress: custom themes, plugins, WooCommerce, Elementor/page builders, website maintenance, HTML/CSS/JavaScript customization.

Verified portfolio projects include:
- AI-Powered Evangadi Forum: full-stack educational Q&A platform with semantic discovery, AI drafting, AI answer evaluation, PDF uploads, vector embeddings, RAG document answering, React, Vite, Node.js, Express, MySQL, and Gemini.
- ChatGPT-Inspired AI Assistant: conversational application with Gemini, conversation history, contextual handling, and Markdown responses.
- MyAI Frame: web application that captures and saves an image, using React, Vite, JavaScript, Node.js, Express, MySQL, and Gemini.
- AI-Powered Legal Case Management System: full-stack legal case management with AI features.
- Face Recognition Attendance System: Python, Flask, OpenCV, face recognition, and attendance processing.
- Multi-Language Voice Chatbot: voice-based assistant for learning and speech interaction.
- Educational and WordPress projects published in the portfolio.

Zelalem offers WordPress website development, WooCommerce/e-commerce development, full-stack web applications, database design, AI-powered applications, website maintenance, and face recognition systems.

Contact:
- Email: zelalembelay932@gmail.com
- Location: Adama, Oromia, Ethiopia
- GitHub: https://github.com/zelalembelay932
- LinkedIn: https://linkedin.com/in/zelalem-belay-8a32212b0

Client workflow:
1. Contact Zelalem with the project topic and requirements.
2. Discuss scope and communicate availability.
3. Zelalem reviews the request and follows up.
Appointment requests are requests only and are not automatically confirmed.

Do not invent experience, dates, client identities, prices, qualifications, certifications, testimonials, or project outcomes beyond this information.
`;

export const portfolioKnowledgeSections = {
  identity: `Zelalem Belay is an AI-powered full-stack application developer and WordPress developer based in Adama, Oromia, Ethiopia.`,
  skills: `Skills: HTML5, CSS3, JavaScript ES6+, React, Vite, Node.js, Express.js, REST APIs, authentication, JWT, Python, Flask, PHP, MySQL, SQL, Google Gemini API, RAG, vector embeddings, semantic search, OpenCV, WordPress custom themes and plugins, WooCommerce, Elementor/page builders, website maintenance, and HTML/CSS/JavaScript customization.`,
  projects: `Verified projects include: AI-Powered Evangadi Forum, ChatGPT-Inspired AI Assistant, MyAI Frame, AI-Powered Legal Case Management System, Face Recognition Attendance System, and a Multi-Language Voice Chatbot.`,
  services: `Services include WordPress and WooCommerce development, full-stack web applications, MySQL database design and optimization, AI-powered applications, website maintenance, and computer vision or face recognition systems.`,
  education: `Education and certifications should only be discussed from information currently verified in the portfolio page. Do not infer or invent additional education or certificates.`,
  contact: `Contact: zelalembelay932@gmail.com. Location: Adama, Oromia, Ethiopia. GitHub: https://github.com/zelalembelay932. LinkedIn: https://linkedin.com/in/zelalem-belay-8a32212b0.`,
};

export function selectPortfolioContext(message) {
  const text = message.toLowerCase();
  const selected = [portfolioKnowledgeSections.identity];
  const includes = (pattern) => pattern.test(text);
  const asksAboutSkills = includes(/skill|technology|tech stack|stack|capability|tool|language|experience|expertise/);
  const asksAboutProjects = includes(/project|built|portfolio|work|forum|assistant|application|system/);
  const asksAboutServices = includes(/service|offer|provide|wordpress|woocommerce|develop|maintenance|hire/);

  if (asksAboutSkills || asksAboutServices) selected.push(portfolioKnowledgeSections.skills);
  if (asksAboutProjects) selected.push(portfolioKnowledgeSections.projects);
  if (asksAboutServices) selected.push(portfolioKnowledgeSections.services);
  if (includes(/education|degree|certificate|certification|study|university|school/)) {
    selected.push(portfolioKnowledgeSections.education);
  }
  if (includes(/contact|email|phone|hire|location|where|work with|reach/)) {
    selected.push(portfolioKnowledgeSections.contact);
  }
  if (selected.length === 1) {
    selected.push(portfolioKnowledgeSections.skills, portfolioKnowledgeSections.projects, portfolioKnowledgeSections.services, portfolioKnowledgeSections.contact);
  }
  return [...new Set(selected)].join("\n");
}
