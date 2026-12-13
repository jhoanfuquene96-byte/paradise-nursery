import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import Navbar from './Navbar';

function CartItem({ irA }) {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // calculo total de plantas y total de dinero s
  let totalPlantas = 0;
  let totalDinero = 0;
  items.forEach((item) => {
    totalPlantas += item.quantity;
    totalDinero += item.cost * item.quantity;
  });

  const aumentar = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const disminuir = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      // si llega a 0 lo quito del carrito
      dispatch(removeItem(item.name));
    }
  };

  const eliminar = (nombre) => {
    dispatch(removeItem(nombre));
  };

  const pagar = () => {
    alert('Próximamente');
  };

  return (
    <div>
      <Navbar irA={irA} paginaActual="carrito" />

      <div className="carrito">
        <h2>Total de plantas: {totalPlantas}</h2>
        <h2>Costo total: ${totalDinero}</h2>

        {items.length === 0 && <p>Tu carrito esta vacio</p>}

        {items.map((item) => (
          <div className="item-carrito" key={item.name}>
            <img src={item.image} alt={item.name} />

            <div className="item-info">
              <h3>{item.name}</h3>
              <p>Precio unitario: ${item.cost}</p>
              <p>Subtotal: ${item.cost * item.quantity}</p>
            </div>

            <div className="item-botones">
              <button onClick={() => disminuir(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => aumentar(item)}>+</button>
            </div>

            <button className="btn-eliminar" onClick={() => eliminar(item.name)}>
              Eliminar
            </button>
          </div>
        ))}

        <div className="acciones">
          <button onClick={() => irA('productos')}>Continuar comprando</button>
          <button onClick={pagar}>Pagar</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;