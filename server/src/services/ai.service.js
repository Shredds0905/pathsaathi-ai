import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
const apiKey = process.env.GEMINI_API_KEY || "";
const MODEL = "gemini-2.0-flash";
let genAI = null;
if (apiKey) {
    genAI = new GoogleGenerativeAI(apiKey);
}
// ─── Rich local mentor brain (works without any API) ──────────────────────────
const MENTOR_BRAIN = [
    {
        patterns: [/hello|hi|hey|namaste|hii|namaskar/i],
        reply: "Namaste! 🙏 Welcome to PathSaathi AI. I'm here to guide you on your learning journey.\n\nI can help you with:\n• 📚 Personalized study plans\n• 💻 Career guidance in tech, business, or exams\n• 🗣️ Explanations in Hindi, English or Hinglish\n• 🎯 Goal setting and daily routines\n\nWhat would you like to explore today?",
    },
    {
        patterns: [/coding|programming|code|developer|software/i],
        reply: "Great choice! 🚀 Coding is one of the best skills for India's job market right now.\n\n**Where to start:**\n1. **Python** — Easiest to learn, used in AI/data science (freeCodeCamp, W3Schools)\n2. **Web Dev (HTML/CSS/JS)** — Build websites (The Odin Project — free)\n3. **Practice daily** on HackerRank, LeetCode (beginner problems)\n\n**Realistic timeline:** With 1-2 hours/day, you can get job-ready in 6-12 months.\n\nWould you like a week-by-week study plan for any specific language?",
    },
    {
        patterns: [/study plan|schedule|routine|timetable|daily plan/i],
        reply: "Here's a proven daily study routine that works for busy learners:\n\n⏰ **Morning (30 min)**\n→ Review yesterday's notes (10 min)\n→ Learn 1 new concept (20 min)\n\n🌞 **Afternoon (45 min)**\n→ Watch 1 tutorial video\n→ Try a small exercise\n\n🌙 **Evening (30 min)**\n→ Practice problem or build something small\n→ Write down 3 things you learned\n\n**Key rule:** Show up every day, even for just 15 minutes. Consistency beats intensity! 💪\n\nWant a plan for a specific subject?",
    },
    {
        patterns: [/job|career|interview|placement|hire|salary/i],
        reply: "For cracking jobs in India's tech sector:\n\n🎯 **What employers actually want:**\n• Real projects on GitHub (3-5 is enough)\n• Basic DSA knowledge (arrays, strings, loops)\n• Good communication skills\n• Problem-solving attitude\n\n📋 **Your 3-month action plan:**\n1. Build 2 projects related to your field\n2. Create a LinkedIn profile with your projects\n3. Apply to 5+ companies per week\n4. Prepare for HR + technical rounds\n\n💰 **Entry-level salaries (2024):** ₹3-6 LPA for freshers, ₹6-12 LPA after 1-2 years.\n\nWhat kind of job role are you targeting?",
    },
    {
        patterns: [/python/i],
        reply: "Python is an excellent choice! 🐍 It's used in web development, AI, data science, and automation.\n\n**Free learning path:**\n1. **Week 1-2:** Python basics — variables, loops, functions (Python.org official tutorial)\n2. **Week 3-4:** Lists, dictionaries, file handling\n3. **Month 2:** Object-oriented programming + small projects\n4. **Month 3:** Choose a path — Django (web), Pandas (data), or Flask (APIs)\n\n**Best free resources:**\n• cs50.harvard.edu/python (Harvard's free Python course)\n• replit.com — code in browser, no installation needed\n• YouTube: Corey Schafer's Python series\n\nWhat do you want to use Python for?",
    },
    {
        patterns: [/web dev|html|css|javascript|react|frontend|backend/i],
        reply: "Web development is a fantastic career path! 🌐\n\n**Full roadmap:**\n\n**Phase 1 — Frontend (2-3 months)**\n✅ HTML → structure of web pages\n✅ CSS → styling and design\n✅ JavaScript → making pages interactive\n✅ React.js → build modern web apps\n\n**Phase 2 — Backend (2 months)**\n✅ Node.js + Express → server-side code\n✅ Databases — MySQL or MongoDB\n✅ REST APIs\n\n**Best free resources:**\n• The Odin Project (theodinproject.com)\n• freeCodeCamp (freecodecamp.org)\n• MDN Web Docs for reference\n\nWith 2 hours/day, you can be job-ready in 6 months. Want me to break down any specific week?",
    },
    {
        patterns: [/upsc|ias|ips|ssc|banking|government|exam|competitive/i],
        reply: "Government exams require strategy and consistency! 📝\n\n**For UPSC/IAS:**\n• **Daily:** Read newspaper (The Hindu) + NCERT books\n• **Focus:** GS Paper 1-4, Current Affairs, Optional Subject\n• **Timeline:** 1-2 years of dedicated preparation\n• **Free resources:** BYJU's IAS, Unacademy free classes, PYQ papers\n\n**For SSC/Banking:**\n• Quantitative Aptitude (R.S. Aggarwal)\n• English Grammar + Comprehension\n• General Knowledge + Current Affairs\n• Daily mock tests on Testbook or Gradeup\n\n**Golden rule:** 6 hours/day focused study + weekly revision + mock tests every Sunday.\n\nWhich exam are you preparing for?",
    },
    {
        patterns: [/data science|machine learning|ai|artificial intelligence|ml/i],
        reply: "Data Science and AI are the hottest fields right now! 🤖\n\n**Learning roadmap:**\n\n**Month 1-2 — Foundations**\n• Python basics + NumPy + Pandas\n• Statistics and probability\n• Data visualization (Matplotlib, Seaborn)\n\n**Month 3-4 — Machine Learning**\n• Scikit-learn (regression, classification, clustering)\n• Feature engineering\n• Model evaluation\n\n**Month 5-6 — Deep Learning**\n• TensorFlow or PyTorch basics\n• Neural networks, CNNs\n• Real projects\n\n**Free resources:**\n• Kaggle.com (free courses + competitions)\n• fast.ai (practical deep learning)\n• Google's Machine Learning Crash Course\n\nWhat's your current Python level?",
    },
    {
        patterns: [/hindi|हिंदी|हिन्दी|मुझे|मैं|कैसे|क्या|batao|kese|kaise|kya|kyu|hai/],
        reply: "बिल्कुल! मैं हिंदी और Hinglish में आपकी मदद कर सकता हूं। 🙏\n\n**आप मुझसे इन विषयों पर पूछ सकते हैं:**\n• 💻 Coding कैसे सीखें (How to learn coding)\n• 📅 Study plan कैसे बनाएं\n• 💼 Job के लिए क्या करें\n• 📚 Exam की तैयारी कैसे करें\n• 🚀 Business शुरू करने के tips\n\nआपको किस चीज़ में मदद चाहिए? बताइए, मैं step-by-step समझाऊंगा!",
    },
    {
        patterns: [/parent|child|kid|son|daughter|beta|beti|baccha|bache/i],
        reply: "As a parent, your involvement is the biggest advantage for your child! 👨‍👩‍👧‍👦\n\n**How to support their learning:**\n1. **Focus on consistency, not just marks:** Encourage them to study 1 hour daily rather than cramming.\n2. **Digital Literacy:** Let them explore coding or tech courses on PathSaathi — it's the future.\n3. **Create a study zone:** A quiet, well-lit corner makes a huge difference.\n4. **Talk about their goals:** Ask what they learned today instead of how much they scored.\n\nHow old is your child? I can suggest specific courses for them!",
    },
    {
        patterns: [/teacher|teach|student progress|class|school|educator/i],
        reply: "Thank you for shaping the future! 🎓 As a teacher, PathSaathi AI is designed to make your job easier.\n\n**Using PathSaathi in your classroom:**\n• **Assign Courses:** Use our curated tech and life skills courses as homework.\n• **Flipped Classroom:** Have students watch the video lessons at home, and do the quizzes in class.\n• **Identify Struggles:** Use the Student Analytics dashboard (coming soon) to see who needs extra help.\n\nWould you like a guide on how to integrate AI tools into your teaching methods?",
    },
    {
        patterns: [/motivat|inspiration|demotivat|give up|quit|discourag|sad|tired|bore|thak|pareshan|haar/i],
        reply: "I hear you — learning can feel tough sometimes. But remember this:\n\n🌟 **Every expert was once a beginner.**\n\nThink about this: The person who graduates from IIT, the software engineer at Google, the successful entrepreneur — they all started exactly where you are right now. The only difference? They didn't quit.\n\n💡 **When you feel like giving up:**\n1. Remember WHY you started\n2. Look back at how far you've already come\n3. Take a 20-minute break — go for a walk\n4. Start with something easy — build momentum\n5. Talk to someone who believes in you\n\n**Your potential is not determined by your past or your circumstances. It's determined by your daily choices.**\n\nYou've got this! What small step can you take right now? 🔥",
    },
    {
        patterns: [/free course|free resources|free learning|youtube|online learning|muft|free mein/i],
        reply: "Here are the best free learning resources available to you right now! 💰\n\n**Completely Free:**\n• 🎓 **SWAYAM** (swayam.gov.in) — Government of India's free courses\n• 💻 **freeCodeCamp** — Web development, data science\n• 🎬 **YouTube** — Khan Academy, Traversy Media, Kunal Kushwaha\n• 📚 **NPTEL** — Engineering & science courses from IITs\n• 🔬 **Kaggle** — Data science and ML\n• 🌐 **The Odin Project** — Full-stack web development\n• 📖 **MIT OpenCourseWare** — CS and programming courses\n\n**For Indian-specific content:**\n• CodeWithHarry (Hindi coding tutorials)\n• Apna College (placement preparation)\n• Study IQ (competitive exams)\n\nWhich topic do you want free resources for?",
    },
    {
        patterns: [/english|communication|speak|language|grammar|angrezi/i],
        reply: "Improving your English can open massive doors in India! 🗣️\n\n**30-day plan to improve English:**\n\n**Week 1 — Foundation**\n• Watch 1 English YouTube video daily (with subtitles)\n• Learn 5 new words every day\n• Read 1 article from The Hindu/Times of India\n\n**Week 2-3 — Practice**\n• Speak to yourself in English for 10 min/day\n• Write a short diary entry in English\n• Listen to English podcasts (BBC Learning English)\n\n**Week 4 — Application**\n• Have conversations with friends/family in English\n• Practice job interview questions\n• Record yourself speaking and listen back\n\n**Free apps:** Duolingo, ELSA Speak, Hello English\n\nWhat aspect of English do you most want to improve?",
    },
    {
        patterns: [/startup|business|entrepreneur|product|idea|dhanda|vyapar/i],
        reply: "Building a startup in India is exciting! 🚀\n\n**Step-by-step guide:**\n\n**Phase 1 — Validate your idea**\n• Identify a real problem people face\n• Talk to 20+ potential customers\n• Build a simple MVP (Minimum Viable Product)\n\n**Phase 2 — Build & Launch**\n• Start lean — don't invest too much money upfront\n• Get your first 10 customers manually\n• Iterate based on feedback\n\n**Phase 3 — Scale**\n• Explore funding: Startup India scheme, angel investors\n• Build a team gradually\n• Focus on one metric: revenue or users\n\n**Resources:**\n• Startup India portal (startupindia.gov.in) — free registration + benefits\n• iStartup, TiE India — mentorship networks\n• Y Combinator's Startup School (free online)\n\nWhat problem does your startup idea solve?",
    },
    {
        patterns: [/thank|thanks|helpful|great|awesome|nice|good|shukriya|dhanyawad/i],
        reply: "You're very welcome! 😊 That's what I'm here for.\n\nRemember: every small step you take today builds towards your bigger goal. Keep that consistency going!\n\nIs there anything else I can help you with? Whether it's a study plan, explaining a concept, or career advice — just ask! 🎯",
    },
];
const smartLocalReply = (message, history) => {
    const lower = message.toLowerCase();
    // Check pattern matches
    for (const { patterns, reply } of MENTOR_BRAIN) {
        if (patterns.some((p) => p.test(message))) {
            return typeof reply === "function" ? reply(message) : reply;
        }
    }
    // Dynamic keyword checking fallback for specific technical terms
    if (lower.includes("html")) {
        return "HTML (HyperText Markup Language) is the standard markup language for creating web pages. It defines the structure of a web page using elements/tags like `<h1>`, `<p>`, `<a>`, and `<div>`.\n\nWould you like me to show you a simple HTML boilerplate template?";
    }
    if (lower.includes("css")) {
        return "CSS (Cascading Style Sheets) is used to style and lay out web pages. For example, you can change the text color, font sizes, spacing (margin/padding), and create beautiful layouts (Flexbox, Grid).\n\nWhat styling property would you like to learn about?";
    }
    if (lower.includes("javascript") || lower.includes(" js")) {
        return "JavaScript is the programming language of the Web. It is used to make web pages interactive (e.g. alert popups, form validation, dynamic content changes, fetching API data).\n\nWould you like an example of a simple JavaScript function?";
    }
    if (lower.includes("variable")) {
        return "A **variable** is a container for storing data values. \n\n• In Python: `name = 'Rohan'`\n• In JavaScript: `const name = 'Rohan'`\n\nYou can change variables later in your code. What programming language are you using?";
    }
    if (lower.includes("loop")) {
        return "A **loop** is used to repeat a block of code multiple times.\n\n• **For Loop**: Repeats for a specific number of times (e.g. iterating through a list).\n• **While Loop**: Repeats as long as a condition is true.\n\nWould you like to see a loop example in Python or JavaScript?";
    }
    if (lower.includes("function") || lower.includes("def ")) {
        return "A **function** is a block of code designed to perform a particular task. It only runs when it is called.\n\n• In Python:\n```python\ndef greet():\n    print('Hello!')\n```\n• In JavaScript:\n```javascript\nfunction greet() {\n    console.log('Hello!');\n}\n```";
    }
    if (lower.includes("array") || lower.includes("list")) {
        return "An **array** (or **list** in Python) is used to store multiple values in a single variable.\n\n• In Python: `fruits = ['apple', 'banana', 'mango']`\n• In JavaScript: `const fruits = ['apple', 'banana', 'mango']`\n\nYou can access items by index, starting at 0 (e.g. `fruits[0]` is `'apple'`).";
    }
    if (lower.includes("upi") || lower.includes("pay")) {
        return "UPI (Unified Payments Interface) is an instant real-time payment system developed by National Payments Corporation of India (NPCI). It allows you to transfer money instantly between bank accounts using a mobile app (like GPay, PhonePe, BHIM).\n\nAlways remember: Never share your UPI PIN or OTP with anyone!";
    }
    if (lower.includes("who are you") || lower.includes("what are you") || lower.includes("your name")) {
        return "I am **PathSaathi AI**, your personalized learning mentor! 🌟 I'm here to help you understand tech concepts, plan your career, and stay motivated. What would you like to learn today?";
    }
    if (lower.includes("what can you do") || lower.includes("help me") || lower.includes("features")) {
        return "I can help you with a lot of things! 🚀\n\n• **Explain Concepts:** Ask me to explain HTML, CSS, JavaScript, or Python.\n• **Study Planning:** I can help you build a daily study routine.\n• **Career Guidance:** Advice on jobs, interviews, and startups.\n• **Doubt Clearing:** Ask me coding doubts in English or Hindi.\n\nTry asking: 'Explain loops in Python'";
    }
    if (lower.includes("quiz") || lower.includes("quizzes") || lower.includes("test")) {
        return "You can find interactive quizzes in the **Quizzes** section of your sidebar (if you are logged in as a Student). Quizzes are a great way to test your knowledge after completing a course lesson! ⚡";
    }
    if (lower.includes("goal") || lower.includes("task")) {
        return "You can manage your daily goals directly on your **Dashboard**! Just type your goal in the 'Today's Goals' box and hit the plus button. Completing goals keeps you consistent. 💪";
    }
    // Context-aware fallback based on conversation history
    const lastAiMsg = [...history].reverse().find((m) => m.role === "ai");
    const contextHint = lastAiMsg ? `(continuing from: "${lastAiMsg.text.slice(0, 80)}")` : "";
    return `That's a very interesting question about "${message.length > 40 ? message.slice(0, 40) + "..." : message}"! 🤔\n\n*(Note: I am currently running in offline-fallback mode since the AI API isn't responding, so my answers are a bit limited right now).* \n\nHowever, I can definitively help you if you ask me about:\n• **Programming** (HTML, CSS, JS, Python, Variables, Loops, Arrays)\n• **Study Plans & Routines**\n• **Career & Jobs**\n• **Startups & UPI**\n\nTry asking me: "Explain JavaScript to me" or "How to learn Python?"`;
};
// ─── Exported service functions ────────────────────────────────────────────────
const MOCK_ROADMAP = (data) => ({
    careerRoadmap: [
        `Learn fundamentals aligned with your goal: "${data.goals || "career growth"}"`,
        "Build hands-on skills through free platforms (SWAYAM, freeCodeCamp, Khan Academy)",
        "Create 2-3 real projects to showcase your abilities",
        "Build your online presence (LinkedIn, GitHub profile)",
        "Network with professionals and apply consistently",
        "Keep upskilling — technology changes fast!",
    ],
    dailyGoals: [
        `Study for ${data.availableTime || "1 hour"} without distractions`,
        "Complete one lesson or exercise",
        "Review previous day's notes (15 min)",
        "Write 1 thing you learned today",
    ],
    weeklyGoals: [
        "Complete one full course module",
        "Build or update one project",
        "Read one article in your field",
        "Assess your progress and adjust plan",
    ],
    recommendedCourses: [
        { title: "Introduction to Web Development", reason: "Best starting point for tech careers in India" },
        { title: "Python Programming Basics", reason: "Most in-demand beginner-friendly language" },
        { title: "English Communication Skills", reason: "Opens global opportunities and better salaries" },
        { title: "Digital Literacy Fundamentals", reason: "Essential for all modern careers" },
    ],
    motivationalNote: `You've taken the first step by being here — that already puts you ahead of most people. Stay consistent, ask for help, and trust the process. Your future self will thank you! 🌟`,
});
export const generateLearningPath = async (onboardingData) => {
    if (!genAI) {
        console.warn("No Gemini API key — using intelligent mock roadmap.");
        return MOCK_ROADMAP(onboardingData);
    }
    try {
        const model = genAI.getGenerativeModel({ model: MODEL });
        const prompt = `You are an expert educational AI mentor for Indian students. Generate a personalized learning roadmap.

Student Profile: ${JSON.stringify(onboardingData)}

Respond with ONLY valid JSON (no markdown). Structure:
{
  "careerRoadmap": ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
  "dailyGoals": ["Goal 1", "Goal 2", "Goal 3"],
  "weeklyGoals": ["Goal 1", "Goal 2"],
  "recommendedCourses": [{"title": "Name", "reason": "Why"}],
  "motivationalNote": "Personal message for this student"
}`;
        const result = await model.generateContent(prompt);
        const text = result.response.text().trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
        return JSON.parse(text);
    }
    catch (err) {
        console.warn("Gemini API error, using smart fallback:", err.message?.slice(0, 80));
        return MOCK_ROADMAP(onboardingData);
    }
};
export const chatWithMentor = async (message, history) => {
    if (!genAI) {
        return { reply: smartLocalReply(message, history) };
    }
    try {
        const model = genAI.getGenerativeModel({ model: MODEL });
        const systemPrompt = `You are PathSaathi AI Mentor for underserved Indian students. Be warm, concise, practical. Help with: career, coding, exams, study plans. Mix Hindi/English if asked in Hindi. Max 4 paragraphs.`;
        const histText = history.slice(-8).map((m) => `${m.role === "user" ? "Student" : "Mentor"}: ${m.text}`).join("\n");
        const result = await model.generateContent(`${systemPrompt}\n\n${histText}\n\nStudent: ${message}\n\nMentor:`);
        return { reply: result.response.text().trim() };
    }
    catch (err) {
        console.warn("Gemini quota/error, using local AI:", err.message?.slice(0, 60));
        return { reply: smartLocalReply(message, history) };
    }
};
//# sourceMappingURL=ai.service.js.map