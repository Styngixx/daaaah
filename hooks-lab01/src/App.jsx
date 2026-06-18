import { useState, useEffect, useRef } from 'react';
import './App.css'; // Importa los estilos

// Componente del Contador (Reto Extra)
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ marginBottom: '20px' }}>
      <p className="label" style={{ textAlign: 'center' }}>COUNTER</p>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(count - 1)}>-1</button>
        {/* Botón Reset del Reto Extra */}
        <button onClick={() => setCount(0)}>Reset</button> 
      </div>
      <p style={{ marginTop: '15px', textAlign: 'center' }}>Valor: {count}</p>
    </div>
  );
}

// Componente Principal
function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tituloEditable, setTituloEditable] = useState('');
  const inputRef = useRef(null);

  // Efecto 1: Fetch de la data
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/3') // Usamos el post #3 como pide tu captura
      .then(res => res.json())
      .then(data => {
        setData(data);
        setTituloEditable(data.title);
        setLoading(false);
      });
  }, []);

  // Efecto 2: Auto-focus
  useEffect(() => {
    if (!loading) {
      inputRef.current.focus();
    }
  }, [loading]);

  if (loading) return <p className="loading">Cargando...</p>;

  return (
    <div className="card" style={{ margin: '0 auto', marginTop: '50px' }}> 
      <h2 style={{ textAlign: 'center' }}>Post #{data.id}</h2> 
      
      {/* Integramos el contador aquí */}
      <Counter />

      <div style={{ textAlign: 'center' }}>
        <p className="label">Título editable</p> 
        <input
          ref={inputRef}
          type="text"
          value={tituloEditable}
          onChange={(e) => setTituloEditable(e.target.value)}
          style={{
            width: '95%',
            padding: '8px',
            marginBottom: '16px',
            background: '#11111b',
            border: '1px solid #2e303a',
            borderRadius: '6px',
            color: '#f3f4f6'
          }}
        />

        <p> 
          <span className="label">Título actual:</span> 
          <br />
          {tituloEditable}
        </p>
      </div>
    </div>
  );
}

export default App;