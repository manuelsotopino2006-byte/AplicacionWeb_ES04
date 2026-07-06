function Header() {
  return (
    <header className="bg-dark text-white text-center py-5">
      <div className="container">
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200"
          alt="Tienda e-commerce"
          className="img-fluid rounded mb-4 header-img"
        />

        <h1 className="display-5 fw-bold">TechStore</h1>

        <p className="lead">
          Landing Page de una tienda e-commerce especializada en productos tecnológicos.
        </p>
      </div>
    </header>
  );
}

export default Header;