function Visitas(){

    let visitas = 0;

    return (
        <button onClick={() => {visitas = visitas + 1; console.info(visitas)}}>
            Visitas: {visitas}
        </button>
    )

}

export default Visitas;