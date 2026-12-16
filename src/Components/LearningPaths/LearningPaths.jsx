import "./LearningPaths.css";

const learningPaths = [
  {
    id: 1,
    name: "Python Programming",
    category: "Programming Language",
    description:
      "Start your programming journey with Python. Learn fundamentals, OOP, automation, and real-world development.",
    level: "Beginner to Advanced",
    duration: "3 months",
    icon: "🐍",
    status: "available",
    topics: ["Python Basics", "OOP", "File Handling"],
  },
  {
    id: 2,
    name: "Java Programming",
    category: "Programming Language",
    description:
      "Explore object-oriented programming, Java fundamentals, collections, and backend development.",
    level: "Beginner to Advanced",
    duration: "Coming Soon",
    icon: "☕",
    status: "upcoming",
    topics: ["Core Java", "OOP", "Collections", "Spring Boot"],
  },
  {
    id: 3,
    name: "JavaScript",
    category: "Web Development",
    description:
      "Learn modern JavaScript and understand how interactive websites and web applications work.",
    level: "Beginner to Advanced",
    duration: "Coming Soon",
    icon: "JS",
    status: "upcoming",
    topics: ["ES6+", "DOM", "Async JavaScript", "APIs"],
  },
  {
    id: 4,
    name: "MERN Stack",
    category: "Full Stack Development",
    description:
      "Build complete web applications using MongoDB, Express.js, React, and Node.js.",
    level: "Intermediate to Advanced",
    duration: "Coming Soon",
    icon: "⚛",
    status: "upcoming",
    topics: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: 5,
    name: "DSA & Problem Solving",
    category: "Computer Science",
    description:
      "Develop logical thinking and master data structures and algorithms through coding problems.",
    level: "Beginner to Advanced",
    duration: "Coming Soon",
    icon: "⌘",
    status: "upcoming",
    topics: ["Arrays", "Strings", "Trees", "Algorithms"],
  },
];

const LearningPaths = () => {
  return (
    <section className="learning-section" id="learning">
      <div className="learning-container">
        <div className="learning-heading">
          <span className="learning-eyebrow">
            <span className="heading-dot"></span>
            EXPLORE & LEARN
          </span>

          <h2>
            Choose Your <span>Learning Path.</span>
          </h2>

          <p>
            From your first line of code to building real-world applications.
            Start learning, one step at a time.
          </p>
        </div>

        <div className="learning-grid">
          {learningPaths.map((path) => (
            <article
              className={`learning-card ${
                path.status === "available" ? "featured-card" : ""
              }`}
              key={path.id}
            >
              <div className="card-top">
                <div className="technology-icon">{path.icon}</div>

                <span className={`course-status ${path.status}`}>
                  {path.status === "available" ? "ONGOING COURSE" : "WAITING"}
                </span>
              </div>

              <div className="card-content">
                <span className="course-category">{path.category}</span>

                <h3>{path.name}</h3>

                <p className="course-description">{path.description}</p>

                <div className="course-topics">
                  {path.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </div>

              <div className="card-bottom">
                <div className="course-level">
                  <span>LEVEL</span>
                  <strong>{path.level}</strong>
                </div>

                <a
                  href={
                    path.status === "available" ? "#tutorials" : "#learning"
                  }
                  className={`course-link ${
                    path.status === "upcoming" ? "disabled-link" : ""
                  }`}
                  onClick={
                    path.status === "upcoming" ?
                      (event) => event.preventDefault()
                    : undefined
                  }
                  aria-disabled={path.status === "upcoming"}
                >
                  {path.status === "available" ?
                    "Explore Course"
                  : "Coming Soon"}

                  <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="learning-footer">
          <p>
            MORE TECHNOLOGIES. MORE POSSIBILITIES.
            <span> THE JOURNEY NEVER STOPS.</span>
          </p>

        </div>
      </div>
    </section>
  );
};

export default LearningPaths;
