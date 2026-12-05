import { useState } from "react";

function Contador(){
    const [cantidad, setCantidad] = useState(0);
    return (
        <div>
            <button onClick={() => setCantidad(cantidad + 1)}>+</button>
            <span> {cantidad} </span>
        </div>
    );
}

export default Contador;