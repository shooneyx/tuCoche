import useAuth from "../context/UseAuth";
import useGet from "./CRUD/GET";
import fotousuario from '../assets/fotousuario.png';
import Navbar from "./Navbar";
import styled from "@emotion/styled";
import type { Theme } from "@emotion/react";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Contenedor = styled.div`
    position: relative;
    width: 90%;
    max-width: 480px;
    margin: 80px auto 60px;
    padding: 80px 40px 40px;
    box-sizing: border-box;
    background-color: ${colores('fondoBlanco')};
    color: ${colores('colorLogo')};
    border: 1px solid ${colores('bordeAzul')};
    border-radius: 24px;
    box-shadow: 0 8px 25px rgba(23, 37, 84, 0.12);
    display: flex;
    flex-direction: column;
    gap: 20px;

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
    gap: 25px;
`;

const DatosPersonales = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;

    h1 {
        grid-column: 1 / -1;
        text-align: center;
    }
`;
const DatosCoches = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;

    h2 {
        grid-column: 1 / -1;
    }
`;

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
                    <Contenedor>
                        <Datos>
                            <div>
                                <Avatar src={fotousuario} alt="icono default usuario"></Avatar>
                            </div>
                            <DatosPersonales>
                                <h1>Tus datos</h1>
                                <h3>- Nombre:</h3>
                                <p>{data?.nombre}</p>
                                <h3>- Correo:</h3>
                                <p>{data?.correo}</p>
                                <h3>- Fecha de Nacimiento: </h3>
                                <p>{data?.fechaNacimiento?.split("T")[0]}</p>
                            </DatosPersonales>
                            <DatosCoches>
                                <h2>Coches de {data?.nombre}</h2>
                                {data?.coches.map(coche => (
                                    <div key={coche._id}>
                                        <h3>Nombre</h3>
                                        <p>{coche.marca} {coche.modelo}</p>
                                    </div>
                                ))}
                            </DatosCoches>
                        </Datos>
                    </Contenedor>
                </div>
            }
        </>
    )
}
export default PerfilUsuario;