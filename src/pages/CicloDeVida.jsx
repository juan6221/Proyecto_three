import React, { useEffect, useState } from "react";

const ComponenteHijo = ({ nombre }) => {
  useEffect(() => {
    console.log(`Componente montado con nombre: ${nombre}`);
    
    return () => {
      console.log("Componente desmontado - cleanup");
    };
  }, []);

  useEffect(() => {
    console.log(`Nombre actualizado a: ${nombre}`);
  }, [nombre]);

  return (
    <div className="card">
      <h4>Componente Hijo</h4>
      <p>Nombre: {nombre}</p>
      <p>Abre la consola del navegador para ver los logs del ciclo de vida</p>
    </div>
  );
};

const CicloDeVida = () => {
  const [mostrar, setMostrar] = useState(true);
  const [nombre, setNombre] = useState("React");
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    console.log("Componente padre montado");
  }, []);

  // Nuevo useEffect para el temporizador
  useEffect(() => {
    let timer;
    if (activo) {
      setMensaje('Temporizador iniciado (componentDidMount)');
      timer = setInterval(() => {
        setSegundos(s => s + 1);
      }, 1000);
    } else if (!activo && segundos !== 0) {
      setMensaje('Temporizador detenido (componentWillUnmount)');
    }
    return () => {
      clearInterval(timer);
    };
  }, [activo]);

  return (
    <div>
      <h2>Definición</h2>
      <p>
        El <strong>ciclo de vida de un componente</strong> en React se refiere a las 
        <strong>etapas por las que pasa un componente</strong> desde que se crea, se renderiza, 
        se actualiza y finalmente se elimina de la interfaz.  
        Conocer este ciclo es fundamental para controlar qué ocurre en cada fase y optimizar el rendimiento.
      </p>

      <img 
        src="https://www.devmedia.com.br/arquivos/Artigos/43555/fig1.png"
        className="concept-img" 
        style={{width: 800, marginBottom: '1rem'}} 
      />

      <h2>Fases del ciclo de vida</h2>
      <ul style={{ listStylePosition: 'inside' }}>
        <li><strong>Montaje (Mounting):</strong> cuando el componente se crea y se muestra en el DOM.</li>
        <li><strong>Actualización (Updating):</strong> cuando cambian las props o el estado, y el componente se vuelve a renderizar.</li>
        <li><strong>Desmontaje (Unmounting):</strong> cuando el componente se elimina del DOM.</li>
      </ul>

      <p>
        En los <b>componentes de clase</b> de React existen métodos del ciclo de vida que permiten controlar en qué momentos 
        se ejecuta cierto código. Algunos de los más conocidos son: <b>componentDidMount</b>, que se ejecuta cuando el 
        componente ha sido montado en el DOM; <b>componentDidUpdate</b>, que se ejecuta cada vez que el componente se 
        actualiza por un cambio en sus props o en su estado; y <b>componentWillUnmount</b>, que se ejecuta justo antes de 
        que el componente sea eliminado de la interfaz.
        <br/><br/>
        Con la llegada de los <b>componentes funcionales</b> y la introducción de los <b>hooks</b>, ya no es necesario 
        depender de las clases para manejar este tipo de lógica. En este caso, se utiliza el hook <b>useEffect</b>, el cual 
        permite ejecutar código después de que el componente se renderiza, reaccionar a cambios en ciertas variables, y 
        también limpiar efectos cuando el componente se desmonta.
      </p>
      
      <h3>Ejemplo de código:</h3>
      <pre>
        <code>{`useEffect(() => {
  // Código a ejecutar al montar el componente
  return () => {
    // Código a ejecutar al desmontar
  };
}, []);`}</code>
      </pre>

      <h3>Ejemplo interactivo - Temporizador con ciclo de vida:</h3>
      <div className="ejemplo-interactivo" style={{ maxWidth: 320, margin: '1rem auto', textAlign: 'center', padding: '1rem', border: '1px solid #444', borderRadius: '8px' }}>
        <p style={{ fontWeight: 'bold', fontSize: 18 }}>Temporizador con ciclo de vida</p>
        <p style={{ fontSize: 24, margin: '12px 0' }}>{segundos} seg</p>
        <button 
          className="ciclo-btn" 
          onClick={() => setActivo(a => !a)} 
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
          {activo ? 'Detener' : 'Iniciar'}
        </button>
        <button 
          className="ciclo-btn" 
          onClick={() => { setSegundos(0); setActivo(false); }}
          style={{ 
            padding: '8px 16px',
            borderRadius: '4px',
            border: 'none',
            background: '#ff6b6b',
            color: '#fff',
            cursor: 'pointer'
          }}
        >
          Reiniciar
        </button>
        <p style={{ marginTop: 12, color: '#61dafb' }}>{mensaje}</p>
      </div>
    </div>
  );
};

export default CicloDeVida;