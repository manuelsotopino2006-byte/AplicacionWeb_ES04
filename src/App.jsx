import { useEffect, useState } from "react";
import Header from "./components/Header";
import ListaProductos from "./components/ListaProductos";
import DetalleProducto from "./components/DetalleProducto";
import Footer from "./components/Footer";

function App() {
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  useEffect(() => {
    const productoGuardado = localStorage.getItem("productoSeleccionado");

    if (productoGuardado) {
      setProductoSeleccionado(JSON.parse(productoGuardado));
    }
  }, []);

  const seleccionarProducto = (producto) => {
    setProductoSeleccionado(producto);
    localStorage.setItem("productoSeleccionado", JSON.stringify(producto));
  };

  return (
    <>
      <Header />

      <main className="container my-5">
        <section className="text-center mb-5">
          <h2 className="fw-bold">Productos destacados</h2>
          <p className="text-muted">
            Revisa nuestros productos principales y selecciona uno para ver más información.
          </p>
        </section>

        <ListaProductos seleccionarProducto={seleccionarProducto} />

        <DetalleProducto producto={productoSeleccionado} />
      </main>

      <Footer />
    </>
  );
}

export default App;