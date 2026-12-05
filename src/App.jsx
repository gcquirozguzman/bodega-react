import "./App.css";
import Producto from "./Producto.jsx";
import Contador from "./Contador.jsx";
import Visitas from "./Visitas.jsx";

function App() {
  return (
    <>
      <header className="letrero">
        <nav className="menu">
          <a href="#catalogo">Catálogo</a>
          <a href="#pedido">Tu pedido</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <h1>Bodega Nodi 2026</h1>
        <p className="horario">Abierto todos los días, de 7 a. m. a 10 p. m.</p>
      </header>

      <section className="reja">
        <p id="aviso">Hoy: <b>oferta</b> en leche</p>
      </section>

      <main className="contenido">
        <section id="catalogo" className="catalogo">
          <h2>Lo que hay hoy</h2>
          <div className="estante">
            <Producto foto="🍞" nombre="Pan" precio={0.5}/>
            <Producto foto="🥛" nombre="Leche" precio={4.2}/>
            <Producto foto="🍚" nombre="Arroz" precio={3.8}/>
          </div>

          <Contador />

          <Visitas />

        </section>

        <aside id="pedido" className="ticket">
          <h2>Tu pedido</h2>
          <p className="ayuda">Tu pedido aparecerá aquí.</p>
        </aside>
      </main>

      <footer id="contacto" className="pie">
        <p>Av. Los Programadores 123, Lima</p>
        <p>Pedidos por WhatsApp: 987 654 321</p>
      </footer>
    </>
  );
}

export default App;
