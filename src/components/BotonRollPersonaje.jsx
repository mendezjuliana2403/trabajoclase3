import React, {useState} from "react";
import { usePerfil } from "../context/PerfilContext";

function BotonRollPersonaje(){
    const {actualizarPerfil} = usePerfil();

    const [cargando, setCargando] = useState(false);

    const buscarpersonajealeatorio = async () => {
            setCargando(true);

            const totalPersonajes = 826;
            const idAleatorio = Math.floor(Math.random() * totalPersonajes) + 1;

            try{
                const respuesta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);

                if (!respuesta.ok) {
                    throw new Error ('Error al conectar la API');
                }

                const datosPersonajes = await respuesta.json();

                actualizarPerfil({
                    name: datosPersonajes.name,
                    imagenurl: datosPersonajes.image
                });
            } catch (error) {
                console.error("Error obtenido el personaje:", error);
                alert("No se pudo obtener el personaje. Inténtalo de nuevo.");
            }finally{
                setCargando(false);
            }
    };

    return (
        <button
            onClick = {buscarpersonajealeatorio}
            disabled={cargando}
        >
            {cargando ? 'Buscando ...' : 'Roll Personaje'}

        </button>
    );
}

export default BotonRollPersonaje;