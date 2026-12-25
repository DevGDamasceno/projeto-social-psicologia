import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import RouteEffects from './components/RouteEffects.jsx';
import Home from './pages/Home.jsx';
import SignupChoice from './pages/SignupChoice.jsx';
import ClientSignup from './pages/ClientSignup.jsx';
import ProfessionalSignup from './pages/ProfessionalSignup.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inscricao" element={<SignupChoice />} />
          <Route path="/inscricao/atendimento" element={<ClientSignup />} />
          <Route path="/inscricao/psicologos" element={<ProfessionalSignup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <RouteEffects />
    </>
  );
}
