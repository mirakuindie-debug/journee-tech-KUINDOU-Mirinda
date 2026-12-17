import Header from "./components/Header";
import ChiffresCles from "./components/ChiffresCles";
import Programme from "./components/Programme";
import ActiviteUne from "./components/ActiviteUne";
import Inscription from "./components/Inscription";
import InfosPratiques from "./components/InfosPratiques";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <ChiffresCles />
        <Programme />
        <ActiviteUne />
        <Inscription />
        <InfosPratiques />
      </main>
      <Footer />
    </div>
  );
}
