
import './App.css'
import Buton from './components/button'
import Titulo from './components/Titulo'
import Profile from './components/Profile'
import MisDatos from './components/MisDatos'
import { useState } from "react";
import { PerfilProvider } from './context/PerfilContext'
import BotonRollPersonaje from './components/BotonRollPersonaje'
import BotonTamanoAleatorio from './components/BotonTamanoAleatorio'

function App() {
  
  const logueado = true;

  const [count, setCount]= useState(0);


    function handleClick(){
            console.log ("Hiciste clic");
            setCount(count + 1)
    }

  return (
    <>
      <PerfilProvider>
        <div>
            <Titulo />
            <Profile />
            <Buton count= {count} onClick={handleClick}/>
            <Buton count= {count} onClick={handleClick}/>
            <br/>
            <BotonTamanoAleatorio></BotonTamanoAleatorio>
            <br/>
            <BotonRollPersonaje></BotonRollPersonaje>
            <div>
              {logueado ? <MisDatos />: <p>No estoy logueado</p>}
            </div>
          </div>  
        </PerfilProvider>

    </>
  )
}

export default App
