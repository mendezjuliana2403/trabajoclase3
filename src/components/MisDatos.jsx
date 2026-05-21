function MisDatos (){

    const productos = [

        {nombre: "Telefono", id: 1, precio:28732873 },
        {nombre: "Computadora", id: 2, precio:2828998292 },
        {nombre: "Mouse", id: 3, precio: 929828892}
    ];

    const listaproductos = productos.map (producto=> 
        <li key={producto.id}>
            {producto.nombre} - {producto.precio}

        </li>
    );


    return(
        <ul>
            {listaproductos}

        </ul>
    )
}

export default MisDatos;