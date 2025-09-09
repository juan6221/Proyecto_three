import React, { useState, useEffect, useContext, createContext } from "react";

const MiContexto = createContext();

const Hooks = () => {
  const [mensaje, setMensaje] = useState("Hola desde useState");
  const [tiempo, setTiempo] = useState(0);
  
  // Nuevos estados para la calculadora
  const [valor1, setValor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [operacion, setOperacion] = useState('+');
  const [resultado, setResultado] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTiempo(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function calcular() {
    const n1 = parseFloat(valor1);
    const n2 = parseFloat(valor2);
    if (isNaN(n1) || isNaN(n2)) {
      setResultado('Valores inválidos');
      return;
    }
    let res;
    switch (operacion) {
      case '+': res = n1 + n2; break;
      case '-': res = n1 - n2; break;
      case '*': res = n1 * n2; break;
      case '/': res = n2 !== 0 ? n1 / n2 : 'División por 0'; break;
      default: res = 'Operación inválida';
    }
    setResultado(res);
  }

  return (
    <MiContexto.Provider value="Valor de contexto">
      <div>
        <h2>Definición</h2>
        <p>
          Los <b>hooks</b> en React son una característica que permite a los 
          <b> componentes funcionales</b> utilizar <b>estado</b> y otras capacidades avanzadas de la librería 
          sin necesidad de escribir componentes de clase. Antes de su aparición, solo los componentes de clase 
          podían manejar <b>state</b> o acceder a métodos del ciclo de vida, lo que hacía que muchos 
          desarrolladores dependieran de clases para tareas relativamente sencillas.
          <br/><br/>
          Con los <b>hooks</b>, React introduce una forma más simple y organizada de reutilizar lógica entre 
          diferentes componentes. Por ejemplo, el <b>useState</b> permite manejar valores que cambian con la 
          interacción del usuario, el <b>useEffect</b> sirve para ejecutar efectos secundarios como peticiones 
          a una API o la suscripción a eventos, y el <b>useContext</b> facilita el uso de información compartida 
          entre varios componentes sin necesidad de pasar props manualmente.
        </p>

        <img 
          src="https://adictosaltrabajo.com/wp-content/uploads/2020/01/Captura-de-pantalla-2020-01-22-a-las-11.54.51-1024x659.png" 
          alt="Hooks" 
          className="concept-img" 
          style={{width: 600, marginBottom: '1rem'}} 
        />

        <h2>Tipos principales de Hooks</h2>
        <ul style={{ listStylePosition: 'inside' }}>
          <li><strong>useState:</strong> permite manejar el estado en un componente funcional.</li>
          <li><strong>useEffect:</strong> controla efectos secundarios y el ciclo de vida (montaje, actualización, limpieza).</li>
          <li><strong>useContext:</strong> accede a datos de un contexto sin necesidad de props.</li>
          <li><strong>useRef:</strong> crea referencias a elementos o valores que persisten entre renders.</li>
          <li><strong>useReducer:</strong> maneja estados más complejos con lógica similar a Redux.</li>
        </ul>

        

        <h3>Ejemplo de código:</h3>
        <pre>
          <code>{`const [valor, setValor] = useState(0);

useEffect(() => {
  // Código a ejecutar
}, [valor]);

const contexto = useContext(MiContexto);`}</code>
        </pre>

        <h3>Ejemplo interactivo - Calculadora con hooks:</h3>
        <div className="ejemplo-interactivo" style={{ 
          maxWidth: 340, 
          margin: '1rem auto', 
          textAlign: 'center',
          padding: '1rem',
          border: '1px solid #444',
          borderRadius: '8px'
        }}>
          <p style={{ fontWeight: 'bold', fontSize: 18 }}>Calculadora con hooks</p>
          <input
            type="number"
            value={valor1}
            onChange={e => setValor1(e.target.value)}
            placeholder="Valor 1"
            style={{
              width: 80,
              marginRight: 8,
              padding: '8px 10px',
              borderRadius: 8,
              border: '1.5px solid #444',
              background: '#23272f',
              color: '#fff',
              fontSize: 16,
              outline: 'none',
              boxShadow: '0 1px 4px #0002',
              transition: 'border 0.2s',
            }}
          />
          <select
            value={operacion}
            onChange={e => setOperacion(e.target.value)}
            style={{
              marginRight: 8,
              padding: '8px 10px',
              borderRadius: 8,
              border: '1.5px solid #444',
              background: '#23272f',
              color: '#fff',
              fontSize: 16,
              outline: 'none',
              boxShadow: '0 1px 4px #0002',
              transition: 'border 0.2s',
            }}
          >
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">×</option>
            <option value="/">÷</option>
          </select>
          <input
            type="number"
            value={valor2}
            onChange={e => setValor2(e.target.value)}
            placeholder="Valor 2"
            style={{
              width: 80,
              marginRight: 8,
              padding: '8px 10px',
              borderRadius: 8,
              border: '1.5px solid #444',
              background: '#23272f',
              color: '#fff',
              fontSize: 16,
              outline: 'none',
              boxShadow: '0 1px 4px #0002',
              transition: 'border 0.2s',
            }}
          />
          <button 
            className="hooks-btn" 
            onClick={calcular} 
            style={{ 
              marginTop: 8,
              padding: '8px 16px',
              borderRadius: '4px',
              border: 'none',
              background: '#61dafb',
              color: '#000',
              cursor: 'pointer'
            }}
          >
            Calcular
          </button>
          <div style={{ fontSize: 20, marginTop: 12, color: '#61dafb' }}>
            {resultado !== null && `Resultado: ${resultado}`}
          </div>
        </div>
      </div>
    </MiContexto.Provider>
  );
};

export default Hooks;