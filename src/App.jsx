import { useState } from 'react';
import ProductList from './ProductList';
import CartItem from './CartItem';

function App() {
  // puede ser: 'inicio', 'productos' o 'carrito'
  const [pagina, setPagina] = useState('inicio');

  return (
    <div>
      {pagina === 'inicio' && (
        <div className="landing">
          <div className="landing-contenido">
            <h1>Paradise Nursery</h1>
            <p>
              Somos un vivero que ama las plantas. Queremos que
              tu casa se llene de vida y color, por eso seleccionamos plantas
              faciles de cuidar para que cualquiera pueda tener su propio
              rincon verde.
            </p>
            <button className="btn-comenzar" onClick={() => setPagina('productos')}>
              Comenzar
            </button>
          </div>
        </div>
      )}

      {pagina === 'productos' && <ProductList irA={setPagina} />}

      {pagina === 'carrito' && <CartItem irA={setPagina} />}
    </div>
  );
}

export default App;
