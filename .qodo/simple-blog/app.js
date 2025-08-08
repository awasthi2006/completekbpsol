// App.js
import React from "react";

const projects = [
  {
    title: "Todo App (Front-End)",
    stack: "HTML, CSS, JavaScript, Tailwind CSS",
    description: [
      "Developed a minimalist and responsive Todo application to manage daily tasks efficiently.",
      "Utilized Tailwind CSS for a modern UI and vanilla JavaScript for dynamic task management.",
      "Hosted the application on Netlify for seamless deployment and accessibility.",
    ],
    live: "#", // Replace with your live link
    github: "#", // Replace with your GitHub repo
  },
  {
    title: "Todo App (Full-Stack)",
    stack: "React.js, Node.js, Express.js, MongoDB, Auth0",
    description: [
      "Built a robust full-stack Todo application enabling users to securely create, update, and delete tasks.",
      "Implemented a React.js front-end for an interactive user experience, with user authentication via Auth0.",
      "Designed a RESTful API using Node.js and Express.js, with MongoDB for persistent storage.",
      "Deployed both backend and frontend for live, production-ready access.",
    ],
    live: "#", // Replace with your live link
    github: "#", // Replace with your GitHub repo
  },
];

function App() {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <header className="bg-blue-800 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Devendra Awasthi</h1>
            <p className="mt-2">B.Tech, Computer Science</p>
            <p className="text-sm">Kashi Institute of Technology, Varanasi</p>
            <p className="text-sm">Oct 2022 – July 2026 | GPA: 7.4/10.0</p>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col md:items-end">
            <p className="text-sm">📞 +91 6393319055</p>
            <p className="text-sm">✉️ Devendraawasthi20061@gmail.com</p>
            <div className="flex space-x-3 mt-2">
              <a href="#" className="underline">LinkedIn</a>
              <a href="#" className="underline">GitHub</a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* About */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">About Me</h2>
          <p>
            Passionate B.Tech student specializing in Computer Science, with a strong foundation in data structures, algorithms, and full-stack development. Experienced in cybersecurity, web development, and database management. Committed to continuous learning and practical application, as reflected in competitive programming achievements and hands-on projects.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Technical Skills</h2>
          <ul className="list-disc list-inside">
            <li><b>Languages:</b> Python, Javascript, C, C++, HTML/CSS, SQL</li>
            <li><b>Developer Tools:</b> Unix, Linux, Bash, Git, GitHub</li>
            <li><b>Technologies/Frameworks:</b> MongoDB, PostgreSQL, React.js, Express.js, Node.js, Redis, Tailwind CSS</li>
          </ul>
        </section>

        {/* Projects */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Projects</h2>
          {projects.map((project, idx) => (
            <div key={idx} className="mb-6 bg-white rounded-lg shadow p-4">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="italic">{project.stack}</p>
              <ul className="list-disc list-inside ml-4 mt-2">
                {project.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
              <div className="mt-2 flex space-x-4">
                <a href={project.live} className="text-blue-700 underline">Live</a>
                <a href={project.github} className="text-blue-700 underline">GitHub</a>
              </div>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Experience</h2>
          <div className="bg-white rounded-lg shadow p-4">
            <b>Cyber Security Intern</b> | Internselite<br />
            Sep – Nov 2024
            <ul className="list-disc list-inside ml-4 mt-2">
              <li>Gained hands-on experience in network security, vulnerability assessment, and threat analysis.</li>
              <li>Worked on security protocols, risk mitigation strategies, and ethical hacking techniques.</li>
              <li>Assisted in identifying and resolving security vulnerabilities to enhance system protection.</li>
            </ul>
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Achievements</h2>
          <ul className="list-disc list-inside">
            <li>Solved over 100+ problems on Codeforces and Leetcode, showcasing skills in programming, data structures, and algorithms.</li>
          </ul>
        </section>

        {/* Coursework */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Coursework</h2>
          <ul className="list-disc list-inside">
            <li>Data Structures/Algorithms</li>
            <li>Computer Networks</li>
            <li>Operating System</li>
            <li>DBMS</li>
          </ul>
        </section>

        {/* Languages & Hobbies */}
        <section className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Languages Known</h2>
            <ul className="list-disc list-inside">
              <li>English</li>
              <li>Hindi</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2">Hobbies</h2>
            <ul className="list-disc list-inside">
              <li>Reading</li>
              <li>Cricket</li>
              <li>Music</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
