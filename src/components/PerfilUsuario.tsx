import useAuth from "../context/UseAuth";
import useGet from "./CRUD/GET";
import fotousuario from '../assets/fotousuario.png';
import Navbar from "./Navbar";

type DatosUsuario = {
    nombre: string,
    correo: string,
    rol: string,
    fechaNacimiento?: string;
    id?: string;
}

function PerfilUsuario(){
    const { usuario } = useAuth();
    const {data, isLoading, error } = useGet<DatosUsuario>(`http://localhost:3000/usuarios/${usuario?.id}`); //datos anteriroes guardados en data

    return(
        <>
            {isLoading ? (
                <p>Cargando...</p>
                ): error ? (
                    <p>Error</p>
                ) : 
                <div>
                    <Navbar />
                    <div>
                        <img src={fotousuario} alt="icono default usuario"></img>
                    </div>
                    <div>
                        <h1>Tus datos</h1>
                        <p>{data?.nombre}</p>
                        <p>{data?.correo}</p>
                        <p>{data?.fechaNacimiento?.split("T")[0]}</p>

                    
                        
                    </div>
                </div>
            }
        </>
    )
}
export default PerfilUsuario;