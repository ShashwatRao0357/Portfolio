
import {
  Mail, ArrowUpRight, Shield, Code2, Monitor,
  Menu, X, GraduationCap, Terminal, ExternalLink,
} from "lucide-react";
import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "Webcam Intrusion Detection System",
    category: "CYBERSECURITY",
    description:
      "A Python-based project exploring webcam monitoring and intrusion detection.",
    tags: ["Python", "OpenCV", "Security"],
    icon: Shield,
    Code2: "",
  },
  {
    number: "02",
    title: "Voice-Automated Multi-Utility Assistant",
    category: "PYTHON DEVELOPMENT",
    description:
      "A voice-controlled assistant designed to perform multiple utilities through spoken commands.",
    tags: ["Python", "Voice Commands", "Automation"],
    icon: Terminal,
    Code2: "",
  },
  {
    number: "03",
    title: "Project Atlas",
    category: "WEB DEVELOPMENT",
    description:
      "A gaming website project focused on creating an engaging web experience for gaming enthusiasts.",
    tags: ["Web Development", "Gaming"],
    icon: Monitor,
    Code2: "",
  },
];

const skills = [
  { name: "Python", category: "Programming" },
  { name: "Cybersecurity", category: "Domain" },
  { name: "Intrusion Detection", category: "Domain" },
  { name: "Computer Networks", category: "Domain" },
  { name: "Web Development", category: "Development" },
  { name: "Code2", category: "Tools" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          SHASHWAT<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </div>

        <a href="#contact" className="nav-button">
          Let's Connect <ArrowUpRight size={16} />
        </a>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              CYBERSECURITY ENTHUSIAST
            </div>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              Shashwat
              <span> Rao.</span>
            </h1>

            <h2>
              Building, exploring & securing the <span>digital world.</span>
            </h2>

            <p className="hero-description">
              I'm a Computer Science student specialising in Cybersecurity at
              UPES, passionate about security technologies, Python development
              and solving real-world problems through technology.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="secondary-button">
                Get In Touch
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/ShashwatRao0357"
                target="_blank"
                rel="noreferrer"
                aria-label="Code2"
              >
                <Code2 size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/035-s7"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <ExternalLink size={19} />
              </a>
              <a href="mailto:shashwat.26113@upes.ac.in" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="glow-sphere">
              <Shield size={100} strokeWidth={1} />
            </div>
            <div className="floating-card floating-card-top">
              <span className="mini-dot"></span>
              DIGITAL SECURITY
            </div>
            <div className="floating-card floating-card-bottom">
              <Code2 size={17} />
              <span>Always learning. Always building.</span>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="eyebrow">01 / ABOUT ME</span>
            <h2>Curious mind. <span>Security-focused.</span></h2>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <GraduationCap size={34} />
            </div>
            <div>
              <h3>A little about me</h3>
              <p>
                I'm currently pursuing B.Tech in Computer Science and
                Engineering with a specialisation in Cybersecurity at UPES.
                I'm interested in understanding how systems work, identifying
                security challenges and building practical solutions.
              </p>
              <p>
                Through personal projects, I'm developing my programming and
                problem-solving skills while exploring the world of
                cybersecurity.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <span className="eyebrow">02 / MY EXPERTISE</span>
            <h2>Technical <span>Skills.</span></h2>
            <p>Technologies and areas I'm exploring and working with.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <Code2 size={19} />
                <div>
                  <h3>{skill.name}</h3>
                  <span>{skill.category}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <span className="eyebrow">03 / SELECTED WORK</span>
            <h2>Projects I've <span>Built.</span></h2>
            <p>A collection of projects, experiments and things I'm working on.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <ProjectIcon size={26} />
                  </div>

                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.Code2 ? (
                    <a
                      href={project.Code2}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View on Code2 <ExternalLink size={15} />
                    </a>
                  ) : (
                    <span className="project-link project-pending">
                      Project details coming soon
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <span className="eyebrow">04 / EDUCATION & EXPERIENCE</span>
            <h2>My <span>Journey.</span></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <span className="timeline-date">CURRENTLY PURSUING</span>
              <h3>B.Tech – Computer Science and Engineering</h3>
              <p>Cybersecurity Specialisation · UPES</p>
              <span className="timeline-note">
                First-year CGPA: 7.5
              </span>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <span className="timeline-date">2025</span>
              <h3>Class XII – CBSE</h3>
              <p>Air Force School Bamrauli, Prayagraj</p>
              <span className="timeline-note">73%</span>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <span className="timeline-date">2023</span>
              <h3>Class X – CBSE</h3>
              <p>Air Force School Bamrauli, Prayagraj</p>
              <span className="timeline-note">86.5%</span>
            </div>
          </div>

          <div className="experience-note">
            <Shield size={22} />
            <div>
              <h3>SRIJAN Internship</h3>
              <p>
                Internship experience — role, dates and responsibilities to
                be added after confirmation.
              </p>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <span className="eyebrow">05 / GET IN TOUCH</span>
          <h2>Have an opportunity or idea?</h2>
          <h2 className="contact-highlight">Let's connect.</h2>
          <p>
            I'm open to learning opportunities, cybersecurity projects and
            meaningful professional connections.
          </p>

          <a
            href="mailto:shashwat.26113@upes.ac.in"
            className="primary-button"
          >
            <Mail size={18} /> Email Me <ArrowUpRight size={18} />
          </a>

          <div className="contact-socials">
            <a href="https://github.com/ShashwatRao0357" target="_blank" rel="noreferrer">
              Code2 <ArrowUpRight size={15} />
            </a>
            <a href="https://www.linkedin.com/in/035-s7" target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          SHASHWAT<span>.</span>
        </a>
        <p>Designed & built by Shashwat Rao · © {new Date().getFullYear()}</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
