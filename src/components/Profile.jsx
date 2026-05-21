import { usePerfil } from "../context/PerfilContext";

function Profile(){
    const {perfil} = usePerfil()

    return(
        <>

        <h1>{perfil.name}</h1>

        <img
            className="avatar"
            src= {perfil.imagenurl}
            style={{
                width: perfil.imagensize,
                height: perfil.imagensize
        }}
        
        />
        </>
    );
}

export default Profile;