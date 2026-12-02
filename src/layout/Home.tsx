import Navbar from "../components/Navbar";
import useGet from "../components/CRUD/GET";
import logo from "../assets/logo.svg";
import styled from "@emotion/styled";
import type { Theme } from "@emotion/react";
import { useNavigate } from "react-router";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Pagina = styled.div`
    min-height: calc(100vh - 64px);
    background-color: ${colores('colorLogo')};
`;

const Cabecera = styled.div`
    background-color: ${colores('colorLogo')};
    color: ${colores('letrasBlancas')};
    padding: 64px 24px 110px;
    text-align: center;

    h1 {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
        margin: 0;
        font-size: 44px;
        letter-spacing: -0.02em;
    }
`;

const InsigniaLogo = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background-color: ${colores('fondoBlanco')};
    box-shadow: 0 0 0 6px ${colores('fondoAzul')};
`;

const Logo = styled.img`
    width: 30px;
    height: auto;
    object-fit: contain;
`;

const Contenido = styled.div`
    max-width: 900px;
    margin: -64px auto 0;
    padding: 0 20px 60px;
`;

const Rejilla = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;

`;

const Tarjeta = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    background-color: ${colores('fondoBlanco')};
    padding: 28px;
    border-radius: 20px;
    border: 1px solid ${colores('bordeAzul')};
    border-top: 6px solid ${colores('fondoAzul')};
    box-shadow: 0 8px 25px rgba(23, 37, 84, 0.12);

    h2 {
        margin: 0;
        font-size: 22px;
        color: ${colores('colorLogo')};
    }

    p {
        margin: 0;
        color: ${colores('colorLetraLogo')};
    }

    p:nth-of-type(2) { //numeros
        font-size: 56px;
        font-weight: 700;
        line-height: 1.1;
        color: ${colores('azulTabla')};
        margin-bottom: 14px;
    }
`;

const Boton = styled.button`
    align-self: flex-start;
    background-color: ${colores('colorLogo')};
    color: ${colores('letrasBlancas')};
    border: none;
    border-radius: 8px;
    padding: 12px 22px;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.15s;

    &:hover {
        background-color: ${colores('azulTabla')};
    }
`;

const Mensaje = styled.p`
    background-color: ${colores('fondoBlanco')};
    color: ${colores('colorLogo')};
    border: 1px solid ${colores('bordeAzul')};
    border-radius: 14px;
    padding: 24px;
    text-align: center;
    box-shadow: 0 8px 25px rgba(23, 37, 84, 0.12);
    margin: 0;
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
    const { data: coches, isLoading: cargandoCoches, error: errorCoches } =useGet<RespuestaCoche>("http://localhost:3000/coches");
    const { data: usuarios, isLoading: cargandoUsuarios, error: errorUsuarios } = useGet<RespuestaUsuario>("http://localhost:3000/usuarios");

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

            <Pagina>
                <Cabecera>
                    <h1>
                        Bienvenido a TuCoche
                        <InsigniaLogo>
                            <Logo src={logo} alt="logopagina" />
                        </InsigniaLogo>
                    </h1>
                </Cabecera>

                <Contenido>
                    {cargandoCoches || cargandoUsuarios ? (
                        <Mensaje>Cargando...</Mensaje>
                    ) : errorCoches || errorUsuarios ? (
                        <Mensaje>Error al cargar los datos</Mensaje>
                    ) : (
                        <Rejilla>
                            <Tarjeta>
                                <h2>Lista Coches</h2>
                                <p>Coches registrados</p>
                                <p>{coches?.data.length}</p>
                                <Boton onClick={moverACoches}>Saber más</Boton>
                            </Tarjeta>

                            <Tarjeta>
                                <h2>Lista Usuarios</h2>
                                <p>Usuarios registrados</p>
                                <p>{usuarios?.data.length}</p>
                                <Boton onClick={moverAUsuarios}>Saber más</Boton>
                            </Tarjeta>
                        </Rejilla>
                    )}
                </Contenido>
            </Pagina>
        </>
    );
}

export default Home;