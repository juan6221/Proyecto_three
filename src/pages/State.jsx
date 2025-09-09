import React, { useState } from "react";

const State = () => {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Definición</h2>
      <p>
        En <strong>React</strong>, el <strong>estado</strong> (state) es un 
        objeto que representa los <strong>datos internos y dinámicos</strong> de un componente.  
        Permite que un componente <strong>recuerde información</strong> entre renderizados 
        y actualice la interfaz de manera automática cuando esos datos cambian.
      </p>

      <img 
        src="https://es.react.dev/_next/image?url=%2Fimages%2Fdocs%2Fdiagrams%2Fpreserving_state_add_component.dark.png&w=1080&q=75" 
        alt="Ejemplo de State" 
        className="concept-img" 
        style={{width: 800, marginBottom: '1rem'}} 
      />

      <h2>Características principales</h2>
      <ul style={{ listStylePosition: 'inside' }}>
        <li>Es <strong>mutable</strong>: puede cambiar a lo largo de la ejecución.</li>
        <li>Se maneja con el hook <code>useState</code> en componentes funcionales.</li>
        <li>Cuando cambia el estado, el componente se <strong>vuelve a renderizar</strong>.</li>
        <li>Es <strong>local</strong> al componente (no se comparte como las props).</li>
      </ul>

      <p>
        El <b>state</b> es una de las características fundamentales en React, ya que permite a los 
        <b>componentes funcionales</b> almacenar y gestionar información local que puede cambiar a lo largo del 
        ciclo de vida del componente. A diferencia de las <b>props</b>, que son valores recibidos desde un 
        componente padre y no pueden modificarse directamente, el <b>state</b> sí puede actualizarse dentro del 
        propio componente, lo que lo convierte en una herramienta clave para crear interfaces dinámicas e 
        interactivas.
        <br/><br/>
        Cada vez que el <b>state</b> cambia mediante una función de actualización, React vuelve a renderizar el 
        componente para reflejar esos cambios en la interfaz. Esto permite, por ejemplo, manejar formularios, 
        contadores, menús desplegables, modales y cualquier tipo de dato que deba variar según la interacción 
        del usuario. 
        <br/><br/>
        En resumen, el <b>state</b> actúa como una memoria interna del componente, garantizando que la 
        aplicación responda de manera adecuada a los eventos y mantenga la coherencia entre la lógica y lo que 
        se muestra en pantalla.
      </p>

      <h2>Ventajas de usar estados</h2>
      <ul style={{ listStylePosition: 'inside' }}>
        <li>Permiten crear <strong>interfaces interactivas</strong>.</li>
        <li>Guardan datos que pueden cambiar en el tiempo.</li>
        <li>Facilitan el control de la <strong>UI dinámica</strong> (formularios, contadores, etc.).</li>
        <li>Permite que los componentes sean interactivos.</li>
        <li>Se actualiza con setState o setNombre, etc.</li>
        <li>Solo afecta al componente donde se declara.</li>
      </ul>
      
      

      <h3>Ejemplo de código:</h3>
      <pre>
        <code>{`const [contador, setContador] = useState(0);

return (
  <div>
    <p>Contador: {contador}</p>
    <button onClick={() => setContador(contador + 1)}>Incrementar</button>
  </div>
);`}</code>
      </pre>

      <h3>Ejemplo interactivo:</h3>
      <div className="ejemplo-interactivo" style={{ 
        maxWidth: 320, 
        margin: '1rem auto', 
        textAlign: 'center',
        padding: '1rem',
        border: '1px solid #444',
        borderRadius: '8px'
      }}>
        <p style={{ fontWeight: 'bold', fontSize: 18 }}>Contador</p>
        <p style={{ fontSize: 24, margin: '12px 0' }}>{contador}</p>
        <button 
          className="state-btn" 
          onClick={() => setContador(contador + 1)} 
          style={{ 
            marginRight: 8,
            padding: '8px 16px',
            borderRadius: '4px',
            border: 'none',
            background: '#61dafb',
            color: '#000',
            cursor: 'pointer'
          }}
        >
          Incrementar
        </button>
        <button 
          className="state-btn" 
          onClick={() => setContador(contador - 1)}
          style={{ 
            padding: '8px 16px',
            borderRadius: '4px',
            border: 'none',
            background: '#ff6b6b',
            color: '#fff',
            cursor: 'pointer'
          }}
        >
          Decrementar
        </button>
      </div>
    </div>
  );
};

export default State;