import AboutUs from "../components/AboutUs";
import CtaSection from "../components/CtaSection";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Navbar from "../components/Navbar";

function Homescreen() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <AboutUs />
                <HowItWorks />
                <CtaSection />
            </main>
            <Footer />
        </>
    )
}

export default Homescreen;
