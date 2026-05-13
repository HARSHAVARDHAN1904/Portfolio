import React from "react";

export default function App() {
  const projects = [
    {
      title: "Finance-Focused News Analysis Tool",
      tech: "Python, OpenAI, LangChain, FAISS, Streamlit",
      desc: "Built an AI-powered finance news analysis system with semantic search and retrieval-based question answering using vector embeddings.",
    },
    {
      title: "Bookstore Web Application",
      tech: "Node.js, Express.js, MongoDB",
      desc: "Built a full-stack CRUD application with RESTful APIs, authentication, role-based access control, optimized MongoDB queries, and structured error-handling middleware.",
    },
    {
      title: "FLIPLEARN – Role-Based Study Application",
      tech: "Android, Java, Firebase",
      desc: "Developed an Android learning application with Firebase authentication, quiz modules, and real-time data handling.",
    },
    {
      title: "AI-Supported Personal Assistant",
      tech: "Python, SpeechRecognition, Pyttsx3",
      desc: "Implemented a voice-controlled assistant capable of executing system commands and automating tasks through speech interaction.",
    },
  ];

  const skills = [
    "Java",
    "Python",
    "JavaScript",
    "Node.js",
    "MongoDB",
    "LangChain",
    "FAISS",
    "Android",
    "Firebase",
    "Docker",
    "Power BI",
    "Figma",
    "UI/UX",
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28 bg-gradient-to-b from-zinc-900 to-black">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
          B Harshavardhan
        </h1>

        <p className="mt-6 text-zinc-300 text-lg md:text-xl">
          Software Engineering Student | AI/ML Enthusiast | Full-Stack Developer
        </p>

        <p className="mt-6 max-w-2xl text-zinc-400 leading-relaxed">
          Passionate about building intelligent systems, scalable applications,
          backend services, and modern digital experiences using AI and
          full-stack technologies.
        </p>

        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a
            href="mailto:hv78450936@gmail.com"
            className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            Contact Me
          </a>

          <a
            href="https://github.com/HARSHAVARDHAN1904"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-cyan-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/harsha-vardhan-947a63254"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-blue-400 transition"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              I am currently pursuing M.Tech Integrated Software Engineering at
              Vellore Institute of Technology with strong interest in AI,
              backend systems, full-stack development, and automation.
            </p>

            <p className="text-zinc-400 leading-relaxed text-lg mt-6">
              I enjoy solving real-world problems by building scalable
              applications and learning modern technologies.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-semibold mb-6">Education</h3>

            <div className="mb-6">
              <h4 className="text-xl font-medium">
                Vellore Institute of Technology
              </h4>

              <p className="text-zinc-400">
                M.Tech Integrated Software Engineering
              </p>

              <p className="text-cyan-400 mt-2">CGPA: 8.79</p>
            </div>

            <div>
              <h4 className="text-xl font-medium">Relevant Coursework</h4>

              <p className="text-zinc-400 mt-2">
                Data Structures & Algorithms, Operating Systems, Software
                Engineering, Database Management Systems, AI/ML Fundamentals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="bg-zinc-950 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Technical Skills
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="px-5 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-cyan-400 transition duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition duration-300 shadow-xl"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-cyan-400 mb-4">{project.tech}</p>

              <p className="text-zinc-400 leading-relaxed">
                {project.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="bg-zinc-950 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Experience
          </h2>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center">
              <div>
                <h3 className="text-2xl font-semibold">UI/UX Intern</h3>

                <p className="text-cyan-400 mt-1">InternPe</p>
              </div>

              <p className="text-zinc-400 mt-3 md:mt-0">
                May 2025 – June 2025
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-zinc-400 list-disc pl-5">
              <li>Designed mobile and web interfaces using Figma.</li>

              <li>Created wireframes, prototypes, and onboarding flows.</li>

              <li>
                Focused on typography, usability, and visual consistency.
              </li>

              <li>Collaborated on modern UI implementation concepts.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-14">
          Certifications
        </h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col md:flex-row md:items-center md:justify-between shadow-xl">
          <div>
            <h3 className="text-2xl font-semibold">
              Google Cloud Skill Badge – Prompt Design in Vertex AI
            </h3>

            <p className="text-zinc-400 mt-2">
              Learned prompt engineering and AI workflow design using Vertex AI.
            </p>
          </div>

          <a
            href="https://www.credly.com/badges/a6881866-c420-4cdc-b644-1f0e890b469e"
            target="_blank"
            rel="noreferrer"
            className="mt-6 md:mt-0 px-5 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            View Credential
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 py-10 text-center text-zinc-500">
        <p>© 2026 B Harshavardhan • Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}