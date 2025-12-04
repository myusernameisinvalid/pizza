import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const API_BASE = 'https://pizza.sulla.hu/pizza';

function App() {
  const [pizzas, setPizzas] = useState([]);
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Összes pizza betöltése (ez működik!)
  useEffect(() => {
    fetch(API_BASE)
      .then(res => {
        if (!res.ok) throw new Error('Nem sikerült betölteni a pizzákat');
        return res.json();
      })
      .then(data => {
        setPizzas(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Részletek megjelenítése (kliens oldalon, mert a /pizza/{id} nem él)
  const showPizzaDetails = (id) => {
    const pizza = pizzas.find(p => p.id === id);
    if (pizza) {
      setSelectedPizza(pizza);
      // Simán görgetünk a részletes nézethez
      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: 'smooth'
        });
      }, 100);
    }
  };

  if (loading) return <div className="text-center mt-5 fs-1">Pizza betöltése...</div>;
  if (error) return <div className="alert alert-danger text-center mt-5 fs-3">{error}</div>;

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5 text-danger fw-bold display-3">Sulla Pizza Étterem</h1>

      {/* Pizza lista */}
      <div className="row row-cols-1 row-cols-md-3 g-4 mb-5">
        {pizzas.map(pizza => (
          <div className="col" key={pizza.id}>
            <div className="card h-100 shadow hover-shadow border-0">
              <img
                src={pizza.image_url}
                className="card-img-top"
                alt={pizza.name}
                style={{ height: '220px', objectFit: 'cover' }}
                onError={(e) => e.target.src = 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Pizza'}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-danger text-center">{pizza.name}</h5>
                <button
                  className="btn btn-lg btn-outline-danger mt-auto"
                  onClick={() => showPizzaDetails(pizza.id)}
                >
                  Részletek
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Részletes nézet */}
      {selectedPizza && (
        <div className="row mt-5 p-5 bg-light rounded shadow-lg">
          <div className="col-lg-7 mb-4">
            <img
              src={selectedPizza.image_url}
              alt={selectedPizza.name}
              className="img-fluid rounded shadow"
              style={{ maxHeight: '600px', width: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="col-lg-5 d-flex flex-column justify-content-center">
            <h2 className="display-4 text-danger mb-4">{selectedPizza.name}</h2>
            <p className="lead fs-3 text-muted">Nincs további leírás elérhető az API-ban.</p>
            <p className="text-secondary fs-5">ID: {selectedPizza.id}</p>
            <button
              className="btn btn-dark btn-lg mt-4"
              onClick={() => {
                setSelectedPizza(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              ← Vissza a listához
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;