import Navbar from "../components/navbar";
import Main from "../components/main";
import About from "../components/about";
import Career from "../components/career";
import Skills from "../components/skills";
import Footer from "../components/footer";
import { JourneyProvider } from "../components/journey/JourneyProvider";
import Companion, { JourneyHUD } from "../components/journey/Companion";
import "../styles/immersive.css";

export default function Home() {
  return <JourneyProvider>
    <a className="skip-link" href="#main-content">Aller au contenu</a>
    <Navbar />
    <Companion />
    <main id="main-content">
      <Main />
      <About />
      <Career />
      <Skills />
    </main>
    <Footer directDelivery={Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim())} />
    <JourneyHUD />
  </JourneyProvider>;
}
