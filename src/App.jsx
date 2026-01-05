import Header from "./component/Header";
import Hero from "./component/Hero";
import About from "./component1/About";
import Skill from "./component2/Skill";
import Project from "./component3/Project";
import Education from "./component4/Education";
import Contact from "./component5/Contact";
import Footer from "./component6/Footer";

function App() {
  return (
    <>
      <Header />

      <section id="home"><Hero /></section>
      <section id="about"><About /></section>
      <section id="skill"><Skill /></section>
      <section id="project"><Project /></section>
      <section id="education"><Education /></section>
      <section id="contact"><Contact /></section>

      <Footer />
    </>
  );
}

export default App;
