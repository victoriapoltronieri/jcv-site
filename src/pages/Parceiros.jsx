import { Link } from "react-router-dom";

import Header from "../components/Header";
import PartnerGrid from "../components/partners/PartnerGrid";

import { partners } from "../data/partners";

import mainLogo from "../assets/logo/logo-principal-horizontal.svg";

import "../styles/Parceiros.css";

export default function Parceiros() {
  return (
    <div className="partners-page">
      <Header />

      <main>
        {/* HERO */}

        <section className="partners-hero">
          <div className="container partners-hero__content">
            <span className="section-label">
              Nossa rede
            </span>

            <h1>
              Parcerias que ajudam
              <br />
              <span>vidas a florescer.</span>
            </h1>

            <p>
              O trabalho da JCV também é construído por empresas,
              instituições e pessoas que acreditam em nossa missão e
              contribuem para ampliar o alcance das nossas ações.
            </p>
          </div>
        </section>

        {/* PARCEIROS */}

        <section className="partners-section">
          <div className="container">
            <div className="partners-section__heading">
              <span className="section-label">
                Quem caminha conosco
              </span>

              <h2>
                Juntos, transformamos apoio em impacto social.
              </h2>

              <p>
                Cada parceria fortalece nossa estrutura e contribui,
                de diferentes formas, para a continuidade dos projetos,
                oficinas e ações desenvolvidos pela JCV.
              </p>
            </div>

            <PartnerGrid partners={partners} />
          </div>
        </section>

        {/* CTA */}

        <section className="partners-cta">
          <div className="container">
            <div className="partners-cta__card">
              <div>
                <span className="section-label">
                  Faça parte
                </span>

                <h2>
                  Sua empresa também pode cultivar vidas conosco.
                </h2>

                <p>
                  Parcerias podem acontecer por meio de recursos,
                  serviços, materiais, conhecimento, estrutura ou
                  outras formas de colaboração.
                </p>
              </div>

              <Link
                to="/colabore"
                className="button button--solid"
              >
                Quero ser parceiro
                <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="partners-footer">
        <div className="container partners-footer__inner">
          <img
            src={mainLogo}
            alt="JCV - Jardins Cultivando Vidas"
            className="partners-footer__logo"
          />

          <p>
            Cultivando convivência, fortalecendo vínculos e valorizando vidas.
          </p>

          <p>
            © 2026 JCV - Jardins Cultivando Vidas.
          </p>
        </div>
      </footer>
    </div>
  );
}