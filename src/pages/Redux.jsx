import React, { useReducer, createContext, useContext } from "react";

// Simulando Redux con useReducer y Context
const initialState = { 
  usuario: '', 
  tareas: [],
  filtro: 'todas' 
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_USUARIO':
      return { ...state, usuario: action.payload };
    case 'AGREGAR_TAREA':
      return { 
        ...state, 
        tareas: [...state.tareas, { id: Date.now(), texto: action.payload, completada: false }] 
      };
    case 'TOGGLE_TAREA':
      return {
        ...state,
        tareas: state.tareas.map(tarea =>
          tarea.id === action.payload ? { ...tarea, completada: !tarea.completada } : tarea
        )
      };
    case 'CAMBIAR_FILTRO':
      return { ...state, filtro: action.payload };
    default:
      return state;
  }
}

// Nuevo reducer para el contador simple
function contadorReducer(state, action) {
  switch (action.type) {
    case 'incrementar':
      return { ...state, valor: state.valor + 1 };
    case 'decrementar':
      return { ...state, valor: state.valor - 1 };
    default:
      return state;
  }
}

const StoreContext = createContext();

const Redux = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [contadorState, contadorDispatch] = useReducer(contadorReducer, { valor: 0 });

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      <div>
        <h2>Definición</h2>
        <p>
          <strong>Redux</strong> es una librería de JavaScript utilizada para 
          <strong>manejar el estado global</strong> de una aplicación.  
          Se integra frecuentemente con <strong>React</strong> para facilitar la gestión 
          y el intercambio de datos entre múltiples componentes.
        </p>
        <p>
          Redux se basa en el patrón de arquitectura <strong>Flux</strong> y utiliza 
          un único <em>store</em> centralizado donde se guarda todo el estado de la aplicación.
        </p>

        <img 
          src="https://media.licdn.com/dms/image/v2/C4D12AQHArcpl561pIA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1642384765203?e=2147483647&v=beta&t=BdRRWvQ96vJ2WXxmFmvE6yD2xzSHRvPO5mqYIQN2g8Q" 
          alt="Redux" 
          className="concept-img" 
          style={{ marginBottom: '1rem', width: 400 }} 
        />

        <h2>Características principales</h2>
        <ul style={{ listStylePosition: 'inside' }}>
          <li>El estado se guarda en un único <strong>store centralizado</strong>.</li>
          <li>El estado es <strong>inmutable</strong> y solo puede cambiarse mediante <strong>acciones</strong>.</li>
          <li>Los cambios son gestionados por funciones llamadas <strong>reducers</strong>.</li>
          <li>Facilita la <strong>comunicación entre componentes</strong> sin necesidad de pasar props manualmente.</li>
          <li>Hace que la aplicación sea más <strong>predecible</strong> y fácil de depurar.</li>
        </ul>
        
        

        <h3>Ejemplo de código:</h3>
        <pre>
          <code>{`import { createStore } from 'redux';

function reducer(state = 0, action) {
  switch (action.type) {
    case 'incrementar':
      return state + 1;
    default:
      return state;
  }
}

const store = createStore(reducer);
store.dispatch({ type: 'incrementar' });`}</code>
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
          <p style={{ fontWeight: 'bold', fontSize: 18 }}>Contador global (simulado)</p>
          <p style={{ fontSize: 24, margin: '12px 0' }}>{contadorState.valor}</p>
          <button 
            className="redux-btn" 
            onClick={() => contadorDispatch({ type: 'incrementar' })} 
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
            className="redux-btn" 
            onClick={() => contadorDispatch({ type: 'decrementar' })}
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
    </StoreContext.Provider>
  );
};

const ComponenteUsuario = () => {
  const { state, dispatch } = useContext(StoreContext);
  
  return (
    <div>
      <h4>Usuario:</h4>
      <input 
        type="text" 
        value={state.usuario} 
        onChange={(e) => dispatch({ type: 'SET_USUARIO', payload: e.target.value })}
        placeholder="Tu nombre"
      />
    </div>
  );
};

const ComponenteTareas = () => {
  const { state, dispatch } = useContext(StoreContext);
  const [nuevaTarea, setNuevaTarea] = React.useState('');
  
  const agregarTarea = () => {
    if (nuevaTarea.trim()) {
      dispatch({ type: 'AGREGAR_TAREA', payload: nuevaTarea });
      setNuevaTarea('');
    }
  };
  
  return (
    <div>
      <h4>Tareas:</h4>
      <input 
        type="text" 
        value={nuevaTarea} 
        onChange={(e) => setNuevaTarea(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={agregarTarea}>Agregar</button>
      
      {state.tareas.map(tarea => (
        <div key={tarea.id} style={{ padding: '5px', margin: '5px 0' }}>
          <span 
            onClick={() => dispatch({ type: 'TOGGLE_TAREA', payload: tarea.id })}
            style={{ 
              textDecoration: tarea.completada ? 'line-through' : 'none',
              cursor: 'pointer'
            }}
          >
            {tarea.completada ? '✅' : '⏳'} {tarea.texto}
          </span>
        </div>
      ))}
    </div>
  );
};

const ComponenteResumen = () => {
  const { state } = useContext(StoreContext);
  
  return (
    <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f9ff', borderRadius: '8px' }}>
      <h4>Estado Global (Store):</h4>
      <p>Usuario: {state.usuario || 'Sin nombre'}</p>
      <p>Total de tareas: {state.tareas.length}</p>
      <p>Completadas: {state.tareas.filter(t => t.completada).length}</p>
    </div>
  );
};

export default Redux;