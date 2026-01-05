import "./Education.css";

function Education() {
  return (
    <section className="education">
      <h2 className="edu-title">Education</h2>

      <div className="edu-card">
        <h3>B.Com (Computer Applications)</h3>
        <p className="college">SRV College Of Arts and Science, Sivakasi</p>
        <p className="year">2021 - 2024</p>
        <p className="desc">
          Studied computer applications along with commerce subjects.
          Gained knowledge in HTML, CSS, JavaScript and React basics.
        </p>
      </div>

      <div className="edu-card">
        <h3>Higher Secondary (HSC)</h3>
        <p className="college">ABC Higher Secondary School</p>
        <p className="year">2019 - 2021</p>
        <p className="desc">
          Completed higher secondary education with focus on
          Computer Science and Mathematics.
        </p>
      </div>
    </section>
  );
}

export default Education;
