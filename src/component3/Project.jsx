import "./Project.css";

function Project() {
  return (
    <div className="project-container">
      <h2 className="project-title">My Projects</h2>

      <div className="project-grid">
        <div className="project-card">
          <h3>Mens Wear Shopping Website</h3>
          <p>
            An e-commerce frontend for mens wear with product listing, UI
            design, and responsive layout.
          </p>
          <div className="project-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>
          <a href="https://ipog1628.github.io/project/" className="project-btn">View Project</a>
        </div>
        <div className="project-card">
          <h3>Train Ticket Booking System</h3>
          <p>
            A web application to book train tickets with seat availability,
            built using React, JSON Server, HTML, and CSS.
          </p>
          <div className="project-tech">
            <span>React</span>
            <span>CSS</span>
            <span>JSON</span>
          </div>
          <a href="http://localhost:5173/" className="project-btn">View Project</a>
        </div>
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>
            Personal portfolio website to showcase skills, projects, and
            contact details using React.
          </p>
          <div className="project-tech">
            <span>React</span>
            <span>CSS</span>
          </div>
          <a href="#" className="project-btn">View Project</a>
        </div>
      </div>
    </div>
  );
}

export default Project;
