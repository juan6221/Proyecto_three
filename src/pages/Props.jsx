import React, { useState } from "react";

const EjemploProps = ({ nombre }) => <p>Hola, {nombre}!</p>;

const Props = () => {
  const [nombre, setNombre] = useState("React");

  return (
    <div>
      <h2>Definición</h2>
    <p>
      En <strong>React</strong>, las <strong>props</strong> (abreviatura de 
      <em>properties</em> o propiedades) son la forma de 
      <strong>pasar información de un componente padre a un componente hijo</strong>.
    </p>
    <p>
      Son inmutables dentro del componente hijo, lo que significa que 
      <strong>no se pueden modificar</strong> desde allí, solo se pueden leer.
    </p>

      <img src="https://kinsta.com/wp-content/uploads/2022/09/React-UI-component.jpg" alt="Ejemplo de Props" className="concept-img" />

      <h2>Características principales</h2>
    <ul style={{ listStylePosition: 'inside' }}>
      <li>Permiten <strong>comunicación</strong> entre componentes.</li>
      <li>Hacen que los componentes sean <strong>dinámicos y reutilizables</strong>.</li>
      <li>Pueden ser cualquier tipo de dato: números, cadenas, objetos, funciones o incluso otros componentes.</li>
      <li>No se pueden modificar en el hijo (son <strong>inmutables</strong>).</li>
    </ul>
      
      <pre>
        <h3>Ejemplo de código:</h3>
        <code>{`
function Saludo(props) {
  return <h1>Hola, {props.nombre}!</h1>;
}

// Uso:
<Saludo nombre="Juan" />
        `}</code>
      </pre>

      <div className="card">
        <h4> Ejercicio Interactivo:</h4>
        <input
          id="nombre-input"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          style={{
            width: 140,
            padding: '8px 10px',
            borderRadius: 8,
            border: '1.5px solid #444',
            background: '#23272f',
            color: '#fff',
            fontSize: 16,
            outline: 'none',
            boxShadow: '0 1px 4px #0002',
            transition: 'border 0.2s',
            marginRight: 8
          }}
        />
        <h4>Resultado:</h4>
        <EjemploProps nombre={nombre} />
      </div>
    </div>
  );
};

export default Props;