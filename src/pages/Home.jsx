import { Link } from 'react-router-dom';
import RodaHero from '../components/RodaHero.jsx';
import AudienceTabs from '../components/AudienceTabs.jsx';
import { DUVIDAS, PARA_QUEM } from '../data/home.js';
import { VALORES } from '../config.js';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Home() {
  usePageTitle();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Tem um lugar pra você na roda.</h1>
            <p className="lead">
              Ligamos quem não consegue pagar o preço de mercado a psicólogas e psicólogos que
              reservam horários a valor social.
            </p>
            <div className="actions">
              <Link to="/inscricao/atendimento" className="btn btn-client">Quero ser atendido(a)</Link>
              <Link to="/inscricao/psicologos" className="btn btn-pro">Sou psicólogo(a)</Link>
            </div>
          </div>
          <RodaHero />
        </div>
      </section>

      <section id="projeto" tabIndex={-1} className="section section-mist" aria-labelledby="titulo-projeto">
        <div className="container about-grid">
          <h2 id="titulo-projeto">Terapia a um valor que cabe no mês.</h2>
          <div>
            <p className="big-text">
              Psicoterapia social é atendimento psicológico com o valor ajustado à realidade de quem
              procura. A terapia é a mesma, com o mesmo cuidado e o mesmo compromisso ético.
            </p>
            <p>
              Quem atende escolhe quantos horários reservar para isso. Nós organizamos as
              inscrições e fazemos a ponte entre os dois lados.
            </p>
            <h3>Para quem é</h3>
            <ul className="ruled-list">
              {PARA_QUEM.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="como-funciona" tabIndex={-1} className="section" aria-labelledby="titulo-como">
        <div className="container">
          <h2 id="titulo-como">Como funciona</h2>
          <AudienceTabs />
        </div>
      </section>

      <section id="valores" tabIndex={-1} className="section section-dark" aria-labelledby="titulo-valores">
        <div className="container values-grid">
          <div>
            <h2 id="titulo-valores">Quanto custa uma sessão</h2>
            <p>
              A referência é a renda por pessoa: some a renda da casa e divida pelo número de
              moradores.
            </p>
            <p className="example-flag">
              Os valores são apenas um exemplo para este protótipo. A tabela final ainda será
              definida.
            </p>
          </div>
          <table className="values-table">
            <caption className="sr-only">Valores de exemplo por sessão, conforme a renda por pessoa</caption>
            <thead>
              <tr>
                <th scope="col">Renda por pessoa</th>
                <th scope="col">Por sessão (exemplo)</th>
              </tr>
            </thead>
            <tbody>
              {VALORES.map((linha) => (
                <tr key={linha.faixa}>
                  <th scope="row">{linha.faixa}</th>
                  <td>{linha.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="duvidas" tabIndex={-1} className="section" aria-labelledby="titulo-duvidas">
        <div className="container faq-grid">
          <h2 id="titulo-duvidas">Dúvidas</h2>
          <div>
            {DUVIDAS.map((item) => (
              <details key={item.pergunta}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="closing" aria-label="Inscrição">
        <div className="closing-half closing-client">
          <h2>Quero fazer terapia</h2>
          <p>Conte um pouco sobre você e os horários em que pode.</p>
          <Link to="/inscricao/atendimento" className="btn btn-dark">Quero ser atendido(a)</Link>
        </div>
        <div className="closing-half closing-pro">
          <h2>Quero atender</h2>
          <p>Reserve alguns horários da sua agenda a valor social.</p>
          <Link to="/inscricao/psicologos" className="btn btn-light">Sou psicólogo(a)</Link>
        </div>
      </section>
    </>
  );
}
