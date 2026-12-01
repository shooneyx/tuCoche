import useAuth from "../context/UseAuth";
import useGet from "./CRUD/GET";
import fotousuario from '../assets/fotousuario.png';
import Navbar from "./Navbar";

type Usuario = {
    id: string;
    nombre: string,
    correo: string,
    rol: string,
    fechaNacimiento?: string;
    coches: Coche[];
}
type Coche = {
    _id: string;
    marca: string;
    modelo: string;
    ano: number;
    precio: number;
    combustible: string;
};

function PerfilUsuario(){
    const { usuario } = useAuth();
    const {data, isLoading, error } = useGet<Usuario>(`http://localhost:3000/usuarios/${usuario?.id}`); //datos anteriroes guardados en data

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
                        <p>Nombre: {data?.nombre}</p>
                        <p>Correo: {data?.correo}</p>
                        <p>Fecha de Nacimiento: {data?.fechaNacimiento?.split("T")[0]}</p>
                        
                    </div>
                </div>
            }
        </>
    )
}
export default PerfilUsuario;