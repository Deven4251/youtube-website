import { useState } from "react";
import "./Tutorials.css";

const filters = ["All", "Python", "Java", "JavaScript", "DSA"];

const tutorials = [
  {
    id: 1,
    title: "Python Programming - Complete Introduction",
    description:
      "Understand Python, its features, installation, and your first program.",
    subject: "Python",
    level: "Beginner",
    duration: "video length",
    lesson: "01",
    videoUrl: "",
    featured: true,
  },
  {
    id: 2,
    title: "Python Variables and Data Types",
    description:
      "Learn variables, numbers, strings, booleans, and type conversion.",
    subject: "Python",
    level: "Beginner",
    duration: "Add duration",
    lesson: "02",
    videoUrl: "",
  },
  {
    id: 3,
    title: "Python Operators and Expressions",
    description:
      "Understand arithmetic, comparison, logical, and assignment operators.",
    subject: "Python",
    level: "Beginner",
    duration: "add timing",
    lesson: "03",
    videoUrl: "",
  },
];

const Tutorials = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredTutorials =
    activeFilter === "All" ? tutorials : (
      tutorials.filter((tutorial) => tutorial.subject === activeFilter)
    );

  const featuredTutorial = filteredTutorials.find(
    (tutorial) => tutorial.featured,
  );

  const regularTutorials = filteredTutorials.filter(
    (tutorial) => !tutorial.featured,
  );

  const renderWatchLink = (tutorial) => {
    if (tutorial.videoUrl) {
      return (
        <a
          href={tutorial.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="tutorial-watch-link"
        >
          Watch Tutorial <span>↗</span>
        </a>
      );
    }

    return (
      <span className="tutorial-link-placeholder">
        YouTube link coming soon
      </span>
    );
  };

  return (
    <section className="tutorials-section" id="tutorials">
      <div className="tutorials-container">
        <div className="tutorials-heading">
          <h2>
            Explore <span>Tutorials.</span>
          </h2>
          <p>
            Practical lessons, clear explanations, and coding knowledge to help
            you become a better developer.
          </p>
        </div>

        <div className="tutorials-toolbar">
          <div className="tutorials-filters" aria-label="Filter tutorials">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`tutorial-filter ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>

          <span className="tutorial-count">
            {filteredTutorials.length} LESSONS
          </span>
        </div>

        {filteredTutorials.length === 0 ?
          <div className="tutorial-empty">
            <span className="empty-icon">⌘</span>
            <h3>Lessons are on the way.</h3>
            <p>
              Tutorials for {activeFilter} will be added here. Keep learning and
              stay connected!
            </p>
          </div>
        : <>
            {featuredTutorial && (
              <article className="featured-tutorial">
                <div className="featured-visual">
                  <div className="featured-visual-top">
                    <span>THE OG DEV</span>
                    <span>FEATURED LESSON</span>
                  </div>

                  <div className="featured-python">
                    <span className="python-symbol">Py</span>
                    <span className="featured-play">▶</span>
                  </div>

                  <div className="featured-visual-bottom">
                    <span>LEARN. CODE. BUILD.</span>
                    <span>LESSON {featuredTutorial.lesson}</span>
                  </div>
                </div>

                <div className="featured-info">
                  <span className="featured-label">FEATURED TUTORIAL</span>

                  <h3>{featuredTutorial.title}</h3>

                  <p>{featuredTutorial.description}</p>

                  <div className="tutorial-meta">
                    <span>{featuredTutorial.subject}</span>
                    <span>{featuredTutorial.level}</span>
                    <span>{featuredTutorial.duration}</span>
                  </div>

                  {renderWatchLink(featuredTutorial)}
                </div>
              </article>
            )}

            {regularTutorials.length > 0 && (
              <div className="tutorial-grid">
                {regularTutorials.map((tutorial) => (
                  <article className="tutorial-card" key={tutorial.id}>
                    <div className="tutorial-thumbnail">
                      <span className="thumbnail-brand">THE OG DEV</span>
                      <span className="thumbnail-number">
                        {tutorial.lesson}
                      </span>
                      <span className="thumbnail-play">▶</span>
                      <span className="thumbnail-subject">
                        {tutorial.subject.toUpperCase()}
                      </span>
                    </div>

                    <div className="tutorial-card-content">
                      <div className="tutorial-card-meta">
                        <span>{tutorial.subject}</span>
                        <span>{tutorial.level}</span>
                      </div>

                      <h3>{tutorial.title}</h3>

                      <p>{tutorial.description}</p>

                      <div className="tutorial-card-bottom">
                        <span>{tutorial.duration}</span>
                        {renderWatchLink(tutorial)}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        }


      </div>
    </section>
  );
};

export default Tutorials;
