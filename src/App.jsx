export default function Portfolio() {
  const skills = [
    'Node.js',
    'MongoDB',
    'AWS Lambda',
    'Azure DevOps',
    'React',
    'Tailwind CSS',
    'MySQL',
    'DynamoDB',
    'Python',
    'OpenCV',
    'Git',
    'TypeScript'
  ];

  const projects = [
    {
      title: 'Trustworthy Medical LLMs',
      description:
        'Researched vulnerabilities in Medical LLMs including prompt injection, jailbreak attacks, and model extraction. Built defense mechanisms and evaluated robustness using semantic metrics.',
      tech: 'Python • NLP • Security • LLMs',
      github: '#'
    },
    {
      title: 'Smart Lab Utilization System',
      description:
        'Built a full-stack lab booking platform with Google Calendar integration and Alexa voice support using React, Express, and MySQL.',
      tech: 'React • Express • MySQL • Tailwind CSS',
      github: '#'
    },
    {
      title: 'Super Store Application',
      description:
        'Developed a multi-role e-commerce platform using AWS serverless services with secure payment integration.',
      tech: 'AWS Lambda • Node.js • DynamoDB • MongoDB',
      github: '#'
    },
    {
      title: 'Image Enhancement Tool',
      description:
        'Created an image enhancement pipeline using OpenCV to improve degraded images and reduce noise.',
      tech: 'Python • OpenCV',
      github: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full backdrop-blur-lg bg-black/40 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">Kavinilavan</h1>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full top-20 left-20"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[100px] rounded-full bottom-20 right-10"></div>

        <div className="text-center relative z-10">
          <p className="uppercase tracking-[8px] text-gray-400 mb-4">
            Backend Developer & DevOps Enthusiast
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Building <span className="text-cyan-400">Scalable</span>
            <br />
            Cloud Applications
          </h1>

          <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed mb-8">
            Computer Science undergraduate passionate about backend systems,
            cloud infrastructure, DevOps, and AI-powered applications.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#projects"
              className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 rounded-2xl font-semibold transition shadow-lg shadow-cyan-500/20"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              className="px-8 py-3 border border-white/20 hover:border-cyan-400 rounded-2xl font-semibold transition"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">
              About <span className="text-cyan-400">Me</span>
            </h2>

            <p className="text-gray-300 leading-8 text-lg mb-6">
              I am currently pursuing B.Tech in Computer Science at Amrita
              Vishwa Vidyapeetham. My primary focus is backend development,
              cloud technologies, and DevOps engineering.
            </p>

            <p className="text-gray-300 leading-8 text-lg mb-6">
              During my internships, I worked with Azure DevOps, AWS Lambda,
              MongoDB, and Node.js to build scalable and cloud-native
              applications.
            </p>

            <p className="text-gray-300 leading-8 text-lg">
              I enjoy solving real-world engineering problems and building
              systems that are fast, reliable, and production-ready.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
            <div className="space-y-6">
              <div>
                <h3 className="text-gray-400 text-sm mb-2">Education</h3>
                <p className="font-semibold text-xl">
                  Amrita Vishwa Vidyapeetham
                </p>
                <p className="text-gray-300">
                  B.Tech Computer Science Engineering
                </p>
              </div>

              <div>
                <h3 className="text-gray-400 text-sm mb-2">Current Focus</h3>
                <p className="text-gray-300">
                  Backend Development • Cloud • DevOps • AI Security
                </p>
              </div>

              <div>
                <h3 className="text-gray-400 text-sm mb-2">Experience</h3>
                <p className="text-gray-300">
                  Azure DevOps Intern at Moog Bangalore
                </p>
                <p className="text-gray-300">
                  Backend Developer Intern at Axchange
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-white/5 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-black/40 border border-white/10 rounded-2xl p-6 text-center hover:scale-105 hover:border-cyan-400 transition duration-300"
              >
                <p className="font-semibold text-lg">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:border-cyan-400 transition duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <span className="text-cyan-400">0{index + 1}</span>
              </div>

              <p className="text-gray-300 leading-7 mb-6">
                {project.description}
              </p>

              <p className="text-sm text-cyan-300 mb-6">{project.tech}</p>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="px-5 py-2 bg-cyan-500 rounded-xl hover:bg-cyan-400 transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            Let's <span className="text-cyan-400">Connect</span>
          </h2>

          <p className="text-gray-300 text-lg mb-12 leading-8">
            Open to internships, backend development opportunities, DevOps
            roles, and collaborative projects.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:kavinvinayagam7@gmail.com"
              className="px-8 py-4 bg-cyan-500 rounded-2xl hover:bg-cyan-400 transition"
            >
              Email Me
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              className="px-8 py-4 border border-white/20 rounded-2xl hover:border-cyan-400 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              className="px-8 py-4 border border-white/20 rounded-2xl hover:border-cyan-400 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 text-center text-gray-500">
        <p>© 2026 Kavinilavan • Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}
