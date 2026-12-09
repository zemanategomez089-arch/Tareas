
import "./Inicio.css";

const Inicio = () => {
  return (
    <div className="inicio">
      <section className="banner">
        <h1>Bienvenidos al Colegio Horizonte</h1>
        <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.</p>
        <button>Inscríbete ahora</button>
      </section>

      <section className="elegir">
        <h2>¿Por qué elegirnos?</h2>

        <div className="tarjetas">
          <div>
            <h3>Docentes calificados</h3>
            <p>Profesores con formación y experiencia.</p>
          </div>

          <div>
            <h3>Laboratorios modernos</h3>
            <p>Espacios para aprender y experimentar.</p>
          </div>

          <div>
            <h3>Formación integral</h3>
            <p>Educación en valores, arte y deporte.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Inicio;
