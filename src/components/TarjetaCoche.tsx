import useGet from "./CRUD/GET";
import iconocoche from "../assets/iconocoche.webp"
import Navbar from "./Navbar";
import { useParams } from "react-router";
import styled from "@emotion/styled";
import type { Theme } from "@emotion/react";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Contenedor = styled.div`
    position: relative;
    width: 90%;
    max-width: 550px;
    margin: 70px auto 60px;
    padding: 80px 40px 40px;
    box-sizing: border-box;
    background-color: ${colores('fondoBlanco')};
    color: ${colores('colorLogo')};
    border: 1px solid ${colores('bordeAzul')};
    border-radius: 24px;
    box-shadow: 0 8px 25px rgba(23, 37, 84, 0.12);
    display: flex;
    flex-direction: column;

`
const Avatar = styled.img`
    position: absolute;
    top: -55px;
    left: 50%;
    transform: translateX(-50%);
    width: 110px;
    height: 110px;
    box-sizing: border-box;
    border-radius: 50%;
    border: 12px solid ${colores('bordeAzul')};
    background-color: ${colores('bordeAzul')};
    color: ${colores('letrasBlancas')};
    display: flex;
    align-items: center;
    justify-content: center;
`;

const Datos = styled.div`
    display: grid;
    grid-template-columns: 1fr;
`;

const DatosPersonales = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;

    h1 {
        text-align: center;
        grid-column: 1 / -1;
    }
`;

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
                    <Contenedor>
                        <div>
                            <Avatar src={iconocoche} alt="icono default coche"></Avatar>
                        </div>
                        <Datos>
                            <DatosPersonales>
                                <h1>Datos del Coche</h1>
                                <h3>- Marca:</h3>
                                <p>{data?.marca}</p>
                                <h3>- Modelo:</h3>
                                <p>{data?.modelo}</p>
                                <h3>- Año de creación:</h3>
                                <p>{data?.ano}</p>
                                <h3>- Precio:</h3>
                                <p>{data?.precio}</p>
                                <h3>- Fecha de Matriculación:</h3>
                                <p>{data?.fechaMatriculacion}</p>
                                <h3>- Tipo de combustible:</h3>
                                <p>{data?.combustible}</p>
                                <h3>- Imagen coche:</h3>
                                <p>{data?.urlImagen}</p>
                            </DatosPersonales>
                        </Datos>
                    </Contenedor>
                </div>
            }
        </>
    )
}
export default TarjetaCoche;