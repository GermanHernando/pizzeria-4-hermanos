import Header from '../header/Header.jsx';
import Hero from '../home/Hero.jsx'
import Historia from '../home/Historia.jsx'
import Contacto from '../home/Contacto.jsx'
import Footer from "../footer/Footer.jsx";
import useScrollReveal from '../hooks/useScrollReveal.js';

const Layout = ({ children }) => {
  useScrollReveal();

  return (
    <div className="layout">
      <Header/>
      <Hero/>
      <main className="content">
        {children}
      </main>
      <Historia/>
      <Contacto/>
      <Footer />
    </div>
  );
}

export default Layout;