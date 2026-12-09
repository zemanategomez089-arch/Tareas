
import "./Contacto.css";

function Contacto() {
  return (
    <div className="contacto">
      <h1>Contáctanos</h1>
      <p>Estamos aquí para atenderte.</p>

      <h2>Información de contacto</h2>
      <p>Dirección: Colegio Horizonte</p>
      <p>Teléfono: 300 000 0000</p>
      <p>Correo: contacto@colegiohorizonte.edu.co</p>

      <h2>Envíanos un mensaje</h2>

      <form>
        <input type="text" placeholder="Nombre completo" />
        <input type="email" placeholder="Correo electrónico" />
        <textarea placeholder="Escribe tu mensaje"></textarea>
        <button type="button">Enviar</button>
      </form>
    </div>
  );
}

export default Contacto;
