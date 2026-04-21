import React, { useEffect, useState } from 'react';

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/items')
      .then(response => response.json())
      .then(data => setItems(data))
      .catch(error => console.error('Error al cargar items:', error));
  }, []);

  return (
    <div className="App">
      <h1>Lista de Items</h1>
      {items.length > 0 ? (
        <ul>
          {items.map(item => (
            <li key={item._id}>{item.name}</li>
          ))}
        </ul>
      ) : (
        <p>No hay items en la base de datos.</p>
      )}
    </div>
  );
}

export default App;
