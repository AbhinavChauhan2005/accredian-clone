import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import TrustedCompanies from "../Components/TrustedCompanies";
import Stats from "../Components/Stats";

import DomainExpertise from "../Components/DomainExpertise";
import CourseCategories from "../Components/CourseCategories";

import Testimonials from "../Components/Testimonials";
import FAQ from "../Components/FAQ";
import Contact from "../Components/Contact";

import Cat from "../Components/Cat";
import ArcEdge from "@/Components/ArcEdge";
import WhoShouldJoin from "@/Components/WhoshouldJoin";
import Howitworks from "../Components/Howitworks";
export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="stats">
          <Stats />
        </section>

        <section id="clients">
          <TrustedCompanies />
        </section>

        <section id="accredian-edge">
          <ArcEdge />
        </section>

        <section id="domain-expertise">
          <DomainExpertise />
        </section>

        <section id="course-categories">
          <CourseCategories />
        </section>

        <section id="who-should-join">
          <WhoShouldJoin />
        </section>

        <section id="cat">
          <Cat />
        </section>

        <section id="howItWorks">
          <Howitworks />
        </section>

        <section id="faqs">
          <FAQ />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>
    </>
  );
}
