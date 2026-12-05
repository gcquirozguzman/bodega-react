import { useState } from "react";

function Producto({ foto, nombre, precio }) {
    const [cantidad, setCantidad] = useState(0);
    return (
        <article className="producto">
            <span className="foto">{foto}</span>
            <h3>{nombre}</h3>
            <p className="categoria">Panadería</p>
            <p className="precio">{precio}</p>
            <div className="cantidad">
                <button onClick={() => setCantidad(cantidad + 1)}>+</button>
                <span> {cantidad} </span>
            </div>
            <p className="subtotal">Subtotal: S/ {(precio * cantidad).toFixed(2)}</p>
        </article>
    );
}

export default Producto;