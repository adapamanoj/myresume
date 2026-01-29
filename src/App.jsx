import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [showProject, setShowProject] = useState(false);

  return (
    <>
      <h1>Resume</h1>

      <div className="card">
        <h2>Adapa Manoj Venkata Siva Sai</h2>
        <p><b>Mobile:</b> 9291595979</p>
        <p><b>Email:</b> adapasiva454@gmail.com</p>
        <p><b>Address:</b> Kakinada</p>
        <p>
          <b>LinkedIn:</b>{" "}
          <a href="https://www.linkedin.com/in/adapamanoj/" target="_blank">
            linkedin.com/in/adapamanoj
          </a>
        </p>
      </div>

      <div className="card">
        <h2>Career Objective</h2>
        <p>
          A highly motivated individual seeking a challenging position in a
          technology-driven organisation that fosters both professional and
          personal growth while leveraging my strengths.
        </p>
      </div>

      <div className="card">
        <h2>Education</h2>
        <ul>
          <li>MCA — Aditya Degree College & PG College (2024–2026)</li>
          <li>BSc Computer Science — Aditya Degree & PG College (2021–2024)</li>
          <li>Intermediate (MPC) — Ushodaya Junior College (2019–2021)</li>
          <li>SSC — ZP High School (2018–2019)</li>
        </ul>
      </div>

      <div className="card">
        <h2>Technical Skills</h2>
        <ul>
          <li>C</li>
          <li>HTML / CSS / JavaScript</li>
          <li>Java</li>
          <li>SQL</li>
          <li>MERN Stack</li>
        </ul>
      </div>

      <div className="card">
        <h2>Internship</h2>
        <p><b>MERN Stack Developer</b></p>
        <p>
          Built full-stack web applications using MongoDB, Express, React,
          and Node. Developed REST APIs and responsive UI.
        </p>
      </div>

      <div className="card">
        <h2>Project</h2>
        <button onClick={() => setShowProject(!showProject)}>
          Show / Hide Project
        </button>

        {showProject && (
          <p>
            Real-Time E-Commerce Website with authentication, product
            catalogue, cart, checkout, admin panel using MERN stack.
          </p>
        )}
      </div>

      <div className="card">
        <h2>Certifications</h2>
        <ul>
          <li>C Essentials 1 & 2 — Cisco</li>
          <li>Python Essentials 1 & 2 — Cisco</li>
          <li>MePro Level 10 — Pearson</li>
          <li>HTML5 Application Development</li>
          <li>MERN Internship Certificate</li>
        </ul>
      </div>

      <div className="card">
        <h2>Languages</h2>
        <p>Telugu, English</p>
      </div>
    </>
  )
}

export default App
