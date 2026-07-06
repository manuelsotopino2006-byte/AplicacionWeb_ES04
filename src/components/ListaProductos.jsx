import ProductoCard from './ProductoCard';

function ListaProductos({ seleccionarProducto }) {
  const productos = [
    {
      id: 1,
      nombre: 'Notebook Gamer Pro',
      descripcion:
        'Notebook de alto rendimiento ideal para videojuegos, programación y diseño gráfico.',
      precio: '$899.990',
      categoria: 'Computadores',
      stock: 8,
      imagen:
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    },
    {
      id: 2,
      nombre: 'Audífonos Bluetooth',
      descripcion:
        'Audífonos inalámbricos con cancelación de ruido y batería de larga duración.',
      precio: '$39.990',
      categoria: 'Accesorios',
      stock: 20,
      imagen:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    },
    {
      id: 3,
      nombre: 'Smartwatch Sport',
      descripcion:
        'Reloj inteligente para monitorear actividad física, ritmo cardíaco y notificaciones.',
      precio: '$59.990',
      categoria: 'Wearables',
      stock: 15,
      imagen:
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    },
  ];

  return (
    <section className="row g-4">
      {productos.map((producto) => (
        <div className="col-md-4" key={producto.id}>
          <ProductoCard
            producto={producto}
            seleccionarProducto={seleccionarProducto}
          />
        </div>
      ))}
    </section>
  );
}

export default ListaProductos;