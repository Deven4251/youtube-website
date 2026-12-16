/* eslint-disable no-undef */
import { useState } from "react";
import "./Projects.css";

const filters = ["All", "Python", "Java", "JavaScript", "MERN"];

const projects = [
  {
    id: 1,
    title: "Personal Expense Tracker",
    category: "Python",
    level: "Beginner",
    description:
      "Build an application to record daily expenses, categorize transactions, and calculate total spending.",
    technologies: ["Python", "File Handling", "JSON"],
    icon: "₹",
    github: "",
    demo: "",
  },
  {
    id: 2,
    title: "Password Generator",
    category: "Python",
    level: "Beginner",
    description:
      "Create a random password generator with customizable length and character options.",
    technologies: ["Python", "Random Module", "Strings"],
    icon: "🔐",
    github: "",
    demo: "",
  },
  {
    id: 3,
    title: "Quiz Application",
    category: "Python",
    level: "Intermediate",
    description:
      "Develop an interactive quiz application with multiple-choice questions and score calculation.",
    technologies: ["Python", "Functions", "Lists"],
    icon: "💡",
    github: "",
    demo: "",
  },
  {
    id: 4,
    title: "Student Management System",
    category: "Java",
    level: "Intermediate",
    description:
      "Manage student records with object-oriented programming and CRUD operations.",
    technologies: ["Java", "OOP", "Collections"],
    icon: "🎓",
    github: "",
    demo: "",
  },
  {
    id: 5,
    title: "Interactive To-Do App",
    category: "JavaScript",
    level: "Beginner",
    description:
      "Create a task manager with add, edit, delete, and completion functionality.",
    technologies: ["JavaScript", "HTML", "CSS"],
    icon: "✓",
    github: "",
    demo: "",
  },
  {
    id: 6,
    title: "Full Stack Task Manager",
    category: "MERN",
    level: "Advanced",
    description:
      "Build a full-stack task management application with authentication and database integration.",
    technologies: ["MongoDB", "Express", "React", "Node.js"],
    icon: "⚡",
    github: "",
    demo: "",
  },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All" ? projects : (
      projects.filter((project) => project.category === activeFilter)
    );

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="projects-eyebrow">
            <span className="projects-dot"></span>
            LEARN BY BUILDING
          </span>

          <h2>
            Turn Knowledge Into <span>Projects.</span>
          </h2>

          <p>
            Don't just watch tutorials. Apply what you learn, build practical
            applications, and develop real coding skills.
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="projects-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`project-filter ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>

          <span className="projects-count">
            {filteredProjects.length} PROJECTS
          </span>
        </div>

        {filteredProjects.length === 0 ?
          <div className="projects-empty">
            <span>⌘</span>
            <h3>Projects coming soon!</h3>
            <p>New projects for this technology will be added here.</p>
          </div>
        : <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article className="project-card" key={project.id}>
                <div className="project-card-visual">
                  <div className="project-visual-top">
                    <span>THE OG DEV</span>
                    <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="project-main-icon">{project.icon}</div>

                  <div className="project-visual-bottom">
                    <span>{project.category.toUpperCase()}</span>
                    <span>BUILD SOMETHING.</span>
                  </div>
                </div>

                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span>{project.category}</span>
                    <span>{project.level}</span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.github ?
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link primary"
                      >
                        <span>GitHub Code</span>
                        <span>↗</span>
                      </a>
                    : <span className="project-coming-soon">
                        Source code coming soon
                      </span>
                    }

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link secondary"
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        }

        <div className="projects-bottom">
          <div>
            <span className="projects-bottom-label">YOUR NEXT STEP</span>
            <h3>Learn it. Build it. Master it.</h3>
            <p>Every expert developer started with their first project.</p>
          </div>

          <a href="#tutorials" className="projects-bottom-button">
            Start Learning <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
