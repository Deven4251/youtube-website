
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO THE OG DEV</span>

          <h1>
            Learn. Code.
            <br />
            <span>Build.</span> Repeat.
          </h1>

          <h2>Your Journey Into Programming Starts Here.</h2>

          <p>
            From Python fundamentals to advanced programming, learn concepts,
            solve problems, and build real-world projects with THE OG DEV.
          </p>

          <div className="hero-buttons">
            <a href="#courses" className="hero-btn primary-btn">
              Explore Courses ↗
            </a>

            <a href="#about" className="hero-btn secondary-btn">
              About Me
            </a>
          </div>

          <div className="hero-note">
            <span>🐍</span>
            Currently Teaching: Python Programming
          </div>
        </div>

        {/* Right Character */}
        <div className="hero-image">
          <img
            src="/images/khaby-lame.png"
            alt="Khaby Lame"
            className="hero-character"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
