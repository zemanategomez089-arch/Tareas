
import "./Contacto.css";

function Contacto() {
    return (
        <div className="contacto">
          <h1>Contáctanos</h1>

          <p>Estamos para atenderte.</p>

          <h2>Información de contacto</h2>

          <p>Teléfono: 300 000 0000</p>
          <p>Correo: colegiohorizonte@gmail.com</p>
          <p>Dirección: Colombia</p>

          <h2>Formulario de contacto</h2>

          <form>
              <label>Nombre:</label>
              <input type="text" placeholder="Escribe tu nombre" />

              <label>Correo:</label>
              <input type="email" placeholder="Escribe tu correo" />

              <label>Mensaje:</label>
              <textarea placeholder="Escribe tu mensaje"></textarea>

              <button type="submit">Enviar</button>
          </form>
      </div>
    );
}

export default Contacto;
