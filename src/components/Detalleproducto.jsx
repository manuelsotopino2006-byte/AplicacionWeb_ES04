function DetalleProducto({ producto }) {
  if (!producto) {
    return (
      <section className="alert alert-info mt-5 text-center">
        Selecciona un producto para ver más información.
      </section>
    );
  }

  return (
    <section className="card mt-5 shadow">
      <div className="row g-0">
        <div className="col-md-5">
          <img
            src={producto.imagen}
            className="img-fluid rounded-start detalle-img"
            alt={producto.nombre}
          />
        </div>

        <div className="col-md-7">
          <div className="card-body">
            <h3 className="card-title">{producto.nombre}</h3>

            <p className="card-text">{producto.descripcion}</p>

            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <strong>Precio:</strong> {producto.precio}
              </li>

              <li className="list-group-item">
                <strong>Categoría:</strong> {producto.categoria}
              </li>

              <li className="list-group-item">
                <strong>Stock disponible:</strong> {producto.stock} unidades
              </li>
            </ul>

            <p className="text-success fw-bold mt-3">
              Este producto fue seleccionado correctamente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DetalleProducto;