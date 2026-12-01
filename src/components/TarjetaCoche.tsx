import useGet from "./CRUD/GET";
import fotousuario from '../assets/fotousuario.png';
import Navbar from "./Navbar";
import { useParams } from "react-router";

type Coche = {
    marca: string,
    modelo: string,
    ano: string,
    precio: string,
    fechaMatriculacion: string,
    combustible: string,
    urlImagen?: string | null;
}


function TarjetaCoche(){
    const {id} = useParams();
    const {data, isLoading, error } = useGet<Coche>(`http://localhost:3000/coches/${id}`); //datos anteriroes guardados en data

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
                        <h1>Datos del Coche</h1>
                        <p>{data?.marca}</p>
                        <p>{data?.modelo}</p>
                        <p>{data?.ano}</p>
                        <p>{data?.precio}</p>
                        <p>{data?.fechaMatriculacion}</p>
                        <p>{data?.combustible}</p>
                        <p>{data?.urlImagen}</p>

                    
                    </div>
                </div>
            }
        </>
    )
}
export default TarjetaCoche;