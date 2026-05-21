import { useState } from "react";

function Buton ({count, onClick}){

    return(
        <button onClick={onClick}>
            Hiciste clic {count} veces.
        </button>
    );
}

export default Buton;