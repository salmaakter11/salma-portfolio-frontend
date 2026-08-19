import Homepage from "@/pages/Homepage";
import About from "@/pages/About";
import Project from "@/pages/Project";
import Contact from "@/pages/Contact";

export default function Page() {
    return (
        <>
            <section id="home">
                <Homepage />
            </section>

            <section id="about">
                <About />
            </section>

            <section id="project">
                <Project />
            </section>

            <section id="contact">
                <Contact />
            </section>
        </>
    );
}
