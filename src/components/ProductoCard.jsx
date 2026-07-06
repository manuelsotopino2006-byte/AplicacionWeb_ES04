function ProductoCard({ producto, seleccionarProducto }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={producto.imagen}
        className="card-img-top producto-img"
        alt={producto.nombre}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{producto.nombre}</h5>

        <p className="card-text text-muted">
          Categoría: {producto.categoria}
        </p>

        <p className="fw-bold">{producto.precio}</p>

        <button
          className="btn btn-primary mt-auto"
          onClick={() => seleccionarProducto(producto)}
        >
          agregar al carro 
        </button>
      </div>
    </div>
  );
}

export default ProductoCard;