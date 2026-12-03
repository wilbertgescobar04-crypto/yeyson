import "./Invitation.css";
import pentacle from "../assets/wicca-pentacle.svg";
import tripleMoon from "../assets/wicca-triple-moon.svg";
import triquetra from "../assets/wicca-triquetra.svg";
import hornedGod from "../assets/wicca-horned-god.svg";
import wheelOfYear from "../assets/wicca-wheel-of-year.svg";
import ankh from "../assets/wicca-ankh.svg";
import cauldron from "../assets/wicca-cauldron.svg";
import chalice from "../assets/wicca-chalice.svg";
import athame from "../assets/wicca-athame.svg";
import spiral from "../assets/wicca-spiral.svg";

const Invitation = () => {
  return (
    <>
      <div className="rock-background">
        <div className="rock-name rn1 rn-beatles">Machu Picchu</div>
        <div className="rock-name rn2 rn-zeppelin">Salkantay</div>
        <div className="rock-name rn3 rn-doors">Verónica (Huaccayhuillca)</div>
        <div className="rock-name rn4">Ausangate</div>
        <div className="rock-name rn5">Otros nevados relevantes</div>
        <div className="rock-name rn6 rn-metallica">Huanacaure</div>
        <div className="rock-name rn7">Pachatusan</div>
        <div className="rock-name rn8">Mama Simona</div>
        <div className="rock-name rn9">Senqa</div>
        <div className="rock-name rn10">Huayna Picchu</div>

        <img src={pentacle} alt="" className="rock-instrument ri1" />
        <img src={tripleMoon} alt="" className="rock-instrument ri2" />
        <img src={triquetra} alt="" className="rock-instrument ri3" />
        <img src={hornedGod} alt="" className="rock-instrument ri4" />
        <img src={wheelOfYear} alt="" className="rock-instrument ri5" />
        <img src={ankh} alt="" className="rock-instrument ri6" />
        <img src={cauldron} alt="" className="rock-instrument ri7" />
        <img src={chalice} alt="" className="rock-instrument ri8" />
        <img src={athame} alt="" className="rock-instrument ri9" />
        <img src={spiral} alt="" className="rock-instrument ri10" />
      </div>

      <div className="main-wrapper">
        <h1 className="main-event-title">
          "SOY YEYSON, EL MAESTRO ESPIRITISTA"
        </h1>
        <h2 className="subtitle">
          "Con años de experiencia en el mundo espiritual"
        </h2>

        <div className="details-card">
          <div className="photo-stack">
            <video
              className="gallery-item"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/bg1.mp4" type="video/mp4" />
            </video>
            <video
              className="gallery-item"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/bg2.mp4" type="video/mp4" />
            </video>
            <video
              className="gallery-item"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/bg3.mp4" type="video/mp4" />
            </video>
            <video
              className="gallery-item"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/bg4.mp4" type="video/mp4" />
            </video>
            <video
              className="gallery-item"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/bg5.mp4" type="video/mp4" />
            </video>
            <video
              className="gallery-item"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/bg6.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <div className="outer-info-container">
          <div className="info-section">
            <strong>ATENCION</strong>
            De lunes a viernes
          </div>

          <div className="info-section">
            <strong>HORA</strong>
            de 7:00 AM a 9:00 PM
          </div>

          <div className="info-section">
            <strong>DIRECCION</strong>
            Manco Capac Comite 8 Lote V 18 Santiago Cusco
            <br />
            Av. Principal #123
          </div>
        </div>

        <div className="actions-container">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Manco%20Capac%20Comite%208%20Lote%20V%2018%20Santiago%20Cusco%20Av.%20Principal%20123"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-custom btn-location"
          >
            Ver Ubicación en GPS
          </a>

          <a
            href="https://wa.me/51991187130"
            target="_blank"
            className="btn-custom btn-whatsapp"
          >
            Confirma tu asistencia
          </a>

          <a href="index.html" className="btn-custom btn-back">
            Volver al Inicio
          </a>
        </div>
      </div>
    </>
  );
};
export default Invitation;
