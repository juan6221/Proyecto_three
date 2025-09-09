import React, { useState } from "react";

const VirtualDOM = () => {
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3']);
  
  // Nuevos estados para el ejemplo de likes
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const agregarItem = () => {
    setItems([...items, `Item ${items.length + 1}`]);
  };

  const eliminarItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  function handleLike() {
    setLiked(l => !l);
    setLikes(l => liked ? l - 1 : l + 1);
  }

  return (
    <div>
      <h2>Definición</h2>
      <p>
        El <strong>Virtual DOM</strong> es una representación ligera y en memoria del 
        <em>DOM real</em>.  
        React lo utiliza para optimizar la actualización de la interfaz, ya que 
        <strong>modificar directamente el DOM real es costoso</strong> en rendimiento.  
        Con el Virtual DOM, React solo actualiza las partes necesarias de la página.
      </p>

      <img 
        src="https://nattia.com/wp-content/uploads/2023/06/Virtual-DOM-en-REACT-2-930x400.png" 
        alt="Virtual DOM" 
        className="concept-img" 
        style={{width: 700, marginBottom: '1rem'}} 
      />

      <h2>Cómo funciona</h2>
      <ol style={{ listStylePosition: 'inside' }}>
        <li>Cuando el estado o las props cambian, React crea una nueva copia del Virtual DOM.</li>
        <li>React compara la nueva copia con la versión anterior (proceso llamado <em>diffing</em>).</li>
        <li>Se identifican solo los cambios necesarios.</li>
        <li>React actualiza de manera eficiente únicamente esas partes en el DOM real.</li>
      </ol>

      <p>
        El <b>Virtual DOM</b> es una representación ligera del <b>DOM real</b> que utiliza React para optimizar el proceso 
        de renderizado. En lugar de trabajar directamente con el árbol completo del navegador cada vez que ocurre un cambio, 
        React crea en memoria una copia simplificada del DOM conocida como <b>Virtual DOM</b>. 
        <br/><br/>
        Cuando el estado o las <b>props</b> de un componente cambian, React actualiza primero esta versión virtual y luego 
        compara las diferencias con el <b>DOM real</b> mediante un proceso llamado <b>diffing</b>. Una vez identificadas las 
        partes que realmente necesitan actualizarse, React modifica únicamente esos elementos en el DOM real, en lugar de 
        volver a renderizar toda la interfaz. 
        <br/><br/>
        Gracias a este enfoque, las aplicaciones construidas con React logran un <b>rendimiento más eficiente</b>, ya que 
        se minimiza el costo de manipular directamente el DOM del navegador, que suele ser una operación lenta. En resumen, 
        el <b>Virtual DOM</b> permite que los cambios en la interfaz sean más rápidos, fluidos y con un mejor uso de los 
        recursos.
      </p>

            <h2>Características principales</h2>
      <ul style={{ listStylePosition: 'inside' }}>
        <li>React actualiza solo lo necesario en el DOM real.</li>
        <li>Mejora el rendimiento de la aplicación.</li>
        <li>Permite interfaces reactivas y rápidas.</li>
      </ul>

      <h2>Ventajas del Virtual DOM</h2>
      <ul style={{ listStylePosition: 'inside' }}>
        <li>Reduce el costo de renderizado en el navegador.</li>
        <li>Permite actualizaciones eficientes y rápidas.</li>
        <li>Facilita la creación de UIs complejas y dinámicas.</li>
      </ul>
      
      

      <h3>Ejemplo de código:</h3>
      <pre>
        <code>{`// React compara el Virtual DOM con el DOM real y actualiza solo lo necesario
ReactDOM.render(<App />, document.getElementById('root'));`}</code>
      </pre>

      <h3>Ejemplo interactivo - Like con animación:</h3>
      <div className="ejemplo-interactivo" style={{ 
        maxWidth: 320, 
        margin: '1rem auto', 
        textAlign: 'center',
        padding: '1rem',
        border: '1px solid #444',
        borderRadius: '8px'
      }}>
        <p style={{ fontWeight: 'bold', fontSize: 18 }}>Like con animación</p>
        <button
          aria-label={liked ? 'Quitar like' : 'Dar like'}
          onClick={handleLike}
          style={{
            background: 'none',
            border: 'none',
            outline: 'none',
            cursor: 'pointer',
            fontSize: 40,
            transition: 'transform 0.15s',
            color: liked ? '#ff4b7d' : '#aaa',
            marginBottom: 8
          }}
        >
          <span style={{
            display: 'inline-block',
            transform: liked ? 'scale(1.2)' : 'scale(1)',
            transition: 'transform 0.15s'
          }}>
            ♥
          </span>
        </button>
        <div style={{ fontSize: 20, color: liked ? '#ff4b7d' : '#aaa' }}>
          {likes} {likes === 1 ? 'like' : 'likes'}
        </div>
      </div>
    </div>
  );
};

export default VirtualDOM;