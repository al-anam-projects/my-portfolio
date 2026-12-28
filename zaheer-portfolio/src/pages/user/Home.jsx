
import Hero from "../../components/user/Hero/Hero";
import About from "../../components/user/About/About";
import Skills from "../../components/user/Skills/Skills";
import Projects from "../../components/user/Projects/Projects";
import Experience from "../../components/user/Experience/Experience";
import Education from "../../components/user/Education/Education";
import Contact from "../../components/user/Contact/Contact";

function Home() {
    return (
        <>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Contact />
        </>
    );
}

export default Home;
