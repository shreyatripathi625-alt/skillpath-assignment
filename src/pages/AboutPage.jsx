import Footer from "../components/Footer";

function AboutPage() {
  return (
    <>
      <div className="page">
        <h1>About SkillPath</h1>

        <p>
          SkillPath helps students learn web
          development using practical projects.
        </p>

        <h2>Features</h2>

        <ul>
          <li>React Learning</li>
          <li>Projects</li>
          <li>Responsive Design</li>
        </ul>
      </div>

      <Footer />
    </>
  );
}

export default AboutPage;