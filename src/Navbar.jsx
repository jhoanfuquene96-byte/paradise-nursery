import { useSelector } from 'react-redux';

function Navbar({ irA, paginaActual }) {
  const items = useSelector((state) => state.cart.items);

  // sumo las cantidades de todas las plantas
  let totalPlantas = 0;
  items.forEach((item) => {
    totalPlantas = totalPlantas + item.quantity;
  });

  return (
    <nav className="navbar">
      <h2 onClick={() => irA('inicio')} style={{ cursor: 'pointer' }}>
        🌿 Paradise Nursery
      </h2>

      <div className="navbar-links">
        {paginaActual === 'carrito' && (
          <button onClick={() => irA('productos')}>Plantas</button>
        )}

        {paginaActual === 'productos' && (
          <button onClick={() => irA('carrito')} className="carrito-icono">
            🛒 <span className="contador">{totalPlantas}</span>
          </button>
        )}

        {paginaActual === 'carrito' && (
          <span className="carrito-icono">
            🛒 <span className="contador">{totalPlantas}</span>
          </span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;