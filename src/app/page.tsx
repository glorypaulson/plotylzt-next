import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./components/Hero"
import AboutUsSection from "./components/About";
import SmoothScrollWrapper from "./components/SmoothScrollWrapper";
import Contact from "./components/Contact";
import Demo from "./components/Demo";
import FeaturesPage from "./components/Features";
import Footer from "./components/Footer";
import Head from "next/head";
import UseCasesPage from "./components/UseCasesPage";


export default function Home() {
  return (
    <>
      <Head>
        <link rel="preload" as="image" href="/assets/approve_event.png" />
        <link rel="preload" as="image" href="/assets/download_events.png" />
        <link rel="preload" as="image" href="/assets/download_marked.png" />
        <link rel="preload" as="image" href="/assets/ecgmonitor.png" />
        <link rel="preload" as="image" href="/assets/edit_event_marking.png" />
        <link rel="preload" as="image" href="/assets/event_marking.png" />
        <link rel="preload" as="image" href="/assets/plotlzt.png" />
        <link rel="preload" as="image" href="/assets/processing.png" />
        <link rel="preload" as="image" href="/assets/upload.png" />
        {/* Add all other important images here */}
      </Head>
      <SmoothScrollWrapper>
        <Navbar />
        <div className="">
          {/* 👇 Match the navbar height */}
          <section id="hero" className="shared-gradient"><Hero /></section>
          <section id="about" className="shared-gradient"><AboutUsSection /></section>
          <section id="features" className="shared-gradient"><FeaturesPage /></section>
          <section id="demo" className="shared-gradient"><Demo /></section>
          <section id="use_cases" className="shared-gradient"><UseCasesPage /></section>
          <section id="contact" className="shared-gradient"><Contact /></section>
          <section id="footer" className="shared-gradient"><Footer /></section>
        </div>
      </SmoothScrollWrapper>
    </>
  );
}
