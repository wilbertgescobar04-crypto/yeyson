import "./Portafolio.css";
import { Link } from "react-router-dom";

const Portafolio = () => {
  return (
    <div className="card-container">
      <h1 className="title">YEYSON</h1>

      <div className="interactive-zone">
        <div className="instrument inst-horus-eye"></div>
        <div className="instrument inst-love-talisman"></div>

        <div>
          <div className="crystal-ball" aria-hidden="true">
            <img className="crystal-ball-art" src="/bola-cristal.png" alt="" />
          </div>

          <div className="click-instruction">
            <Link className="click-text" to="/invitation">
              hacer click aquí
            </Link>
            <div className="custom-cursor"></div>
          </div>
        </div>

        <div className="instrument inst-star-of-david"></div>
        <div className="instrument inst-yin-yang"></div>
      </div>

      <p className="footer-text">Maestro Espiritista</p>
    </div>
  );
};
export default Portafolio;
