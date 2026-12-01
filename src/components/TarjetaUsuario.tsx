import useGet from "./CRUD/GET";
import fotousuario from '../assets/fotousuario.png';
import Navbar from "./Navbar";
import { useParams } from "react-router";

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

function TarjetaUsuario(){
    const {id} = useParams();
    const {data, isLoading, error } = useGet<Usuario>(`http://localhost:3000/usuarios/${id}`); //datos anteriroes guardados en data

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
                        <h1>Datos de {data?.nombre}</h1>
                        <p>{data?.correo}</p>
                        <p>{data?.fechaNacimiento?.split("T")[0]}</p>
                    </div>
                    <div>
                        <h2>Coches de {data?.nombre}</h2>
                    </div>
                    {data?.coches.map(coche => (
                        <div key={coche._id}>
                            {coche.marca} {coche.modelo}
                        </div>
                    ))}
                </div>
            }
        </>
    )
}
export default TarjetaUsuario;