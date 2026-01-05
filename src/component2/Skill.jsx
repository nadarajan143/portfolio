import "./Skill.css";

function Skill() {
  return (
    <div className="container3">
      <h2 className="skill-title">My Skills</h2>

      <div className="skills-grid">
        <div className="skill-card">
          <img src="/html-5.png" alt="HTML5" />
          <h3>HTML5</h3>
        </div>

        <div className="skill-card">
          <img src="/css-3.png" alt="CSS3" />
          <h3>CSS3</h3>
        </div>

        <div className="skill-card">
          <img src="/java-script.png" alt="JavaScript" />
          <h3>JavaScript</h3>
        </div>

        <div className="skill-card">
          <img src="/library.png" alt="React" />
          <h3>React.js</h3>
        </div>

        <div className="skill-card">
          <img src="/github.png" alt="GitHub" />
          <h3>GitHub</h3>
        </div>
      </div>
    </div>
  );
}

export default Skill;
