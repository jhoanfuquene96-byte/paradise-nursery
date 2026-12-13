import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import Navbar from './Navbar';

const categorias = [
  {
    categoria: 'Plantas de aire',
    plantas: [
      { name: 'Tillandsia', image: 'https://media.admagazine.com/photos/67e5c4c38dfaa23050061eac/16:9/w_1920,c_limit/clavel-del-aire-foto.jpg', cost: 15 },
      { name: 'Pothos', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOlWekxhaUA6l3o-ciAyRB_lj6KK3LGPoL2qpjH0l-34fYFKda3twqIeWYufZZLu9A3BkpfvS92UsRw9JkTlHlxRNEH33i30of73YK4L9h&s=10', cost: 12 },
    ],
  },
  {
    categoria: 'Plantas aromaticas',
    plantas: [
      { name: 'Lavanda', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzpqNzS_zPBBG9LCpOa7GO_8o_8CGEPY7-leWPabGMJQ&s=10', cost: 20 },
      { name: 'Menta', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtpadVwN6rJ9eNDGDhgIkV1fP20FPm0ECWScEBg8Jrww&s=10', cost: 10 },
    ],
  },
  {
    categoria: 'Suculentas',
    plantas: [
      { name: 'Aloe Vera', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT20lNe_pNiZB9-4PXHYXou3XoZPVq_bPqrbwUqVaZ60A&s=10', cost: 14 },
      { name: 'Cactus', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1VAi4ox8VnBoVXTSXr-zsNQVR_JECA1JxNhKbCVMqA&s=10', cost: 9 },
    ],
  },
];

function ProductList({ irA }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  // para saber si la planta ya esta en el carrito
  const estaEnCarrito = (nombre) => {
    return items.some((item) => item.name === nombre);
  };

  const agregar = (planta) => {
    dispatch(addItem(planta));
  };

  return (
    <div>
      <Navbar irA={irA} paginaActual="productos" />

      <div className="productos">
        {categorias.map((cat) => (
          <div key={cat.categoria}>
            <h2 className="titulo-categoria">{cat.categoria}</h2>

            <div className="fila-plantas">
              {cat.plantas.map((planta) => (
                <div className="tarjeta" key={planta.name}>
                  <img src={planta.image} alt={planta.name} />
                  <h3>{planta.name}</h3>
                  <p>${planta.cost}</p>
                  <button
                    onClick={() => agregar(planta)}
                    disabled={estaEnCarrito(planta.name)}
                  >
                    {estaEnCarrito(planta.name) ? 'Añadida' : 'Añadir a la cesta'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;