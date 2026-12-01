import Navbar from "../components/Navbar";
import useGet from "../components/CRUD/GET";
import logo from "../assets/logo.svg";
import styled from "@emotion/styled";
import { useNavigate } from "react-router";

const Logo = styled.img`
    width: 30px;
    height: auto;
    object-fit: contain;
`;

const Tarjeta = styled.div`
    background-color: #fff;
    padding: 20px;
    border-radius: 10px;
`;

type RespuestaCoche = {
    links: {
        prev: string | null;
        next: string | null;
    };
    data: Coche[];
};

type Coche = {
    _id: string;
    marca: string;
    modelo: string;
    ano: number;
    precio: number;
    fechaMatriculacion: string;
    combustible: string;
    urlImagen?: string | null;
    usuario: string;
};

type DatosUsuario = {
    nombre: string;
    correo: string;
    rol: string;
    fechaNacimiento?: string;
    id?: string;
};

type RespuestaUsuario = {
    mensaje: string;
    data: DatosUsuario[];
};

function Home(){
    const { data: coches, isLoading: cargandoCoches, error: errorCoches } =
        useGet<RespuestaCoche>("http://localhost:3000/coches");

    const { data: usuarios, isLoading: cargandoUsuarios, error: errorUsuarios } =
        useGet<RespuestaUsuario>("http://localhost:3000/usuarios");

    const navegar = useNavigate();

    const moverACoches = () => {
        navegar("/coches");
    };

    const moverAUsuarios = () => {
        navegar("/usuarios");
    };

    return (
        <>
            <Navbar />

            <div>
                <h1>Bienvenido a TuCoche <Logo src={logo} alt="logopagina" /></h1>

                {cargandoCoches || cargandoUsuarios ? (
                    <p>Cargando...</p>
                ) : errorCoches || errorUsuarios ? (
                    <p>Error al cargar los datos</p>
                ) : (
                    <>
                        <Tarjeta>
                            <h2>Lista Coches</h2>
                            <p>Coches registrados</p>
                            <p>{coches?.data.length}</p>
                            <button onClick={moverACoches}>Saber más</button>
                        </Tarjeta>

                        <Tarjeta>
                            <h2>Lista Usuarios</h2>
                            <p>Usuarios registrados</p>
                            <p>{usuarios?.data.length}</p>
                            <button onClick={moverAUsuarios}>Saber más</button>
                        </Tarjeta>
                    </>
                )}
            </div>
        </>
    );
}

export default Home;