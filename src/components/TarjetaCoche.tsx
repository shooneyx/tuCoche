import useGet from "./CRUD/GET";
import iconocoche from "../assets/iconocoche.webp"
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
                        <img src={iconocoche} alt="icono default coche"></img>
                    </div>
                    <div>
                        <h1>Datos del Coche</h1>
                        <p>Marca: {data?.marca}</p>
                        <p>Modelo: {data?.modelo}</p>
                        <p>Año de creación: {data?.ano}</p>
                        <p>Precio: {data?.precio}</p>
                        <p>Fecha de Matriculación: {data?.fechaMatriculacion}</p>
                        <p>Tipo de combustible: {data?.combustible}</p>
                        <p>{data?.urlImagen}</p>

                    </div>
                </div>
            }
        </>
    )
}
export default TarjetaCoche;