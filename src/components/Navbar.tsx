import styled from '@emotion/styled';
import { NavLink, useNavigate } from 'react-router';
import logo from '../assets/logo.svg';
import fotousuario from '../assets/fotousuario.png';
import { useState } from 'react';
import useAuth from '../context/UseAuth';
import usePost from './CRUD/POST';
import type { Theme } from '@emotion/react';

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Nav = styled.nav`
    display: flex;
    background-color: ${colores('fondoAzul')};
    color: ${colores('letrasBlancas')};
    justify-content: left;
    align-items: center;
    gap: 5px;
    padding-left: 10px;

    img{
        width: 30px;
        height: auto;
        object-fit: contain;
    }
`

const Enlace = styled(NavLink)`
    text-decoration: none;
    color: ${colores('letrasBlancas')};
    padding: 10px;

    &.active {
        color: ${colores('letrasBlancas')};
        background-color: ${colores('fondoAzul')};
        border-radius: 5px;
        font-weight: bold;
    }
`;

const ContenedorDropdown = styled.div`
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-left: auto;
`

const BotonDropdown = styled.button`
    background-color: ${colores('fondoAzul')};
    color: ${colores('letrasBlancas')};
    border: none;
    padding: 10px 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 24px;

    img {
        width: 30px;
        height: auto;
        object-fit: contain;
    }
`;

const OpcionesDropdown = styled.div`
    position: absolute;
    top: 100%;
    left: 0;
    color: ${colores('letrasNegras')};
    background-color: ${colores('fondoBlanco')};
    min-width: 120px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    z-index: 1;
    border: 1px solid #5CBEFF;
    border-radius: 5px;
`;
const Opcion = styled.div`
    padding: 10px;
    cursor: pointer;

    &:hover {
        background-color: ${colores('fondoBlanco')};
        color: ${colores('letrasNegras')};
    }
`;

type Usuario = {
    nombre: string,
    correo: string,
    contrasena: string,
    fechaNacimiento?: string;
}
type RespuestaUsuario = {
  mensaje: string,
  token: string,
  usuario: DatosUsuario;
}
type DatosUsuario = {
  nombre: string,
  contrasena: string,
  correo: string,
  fechaNacimiento?: string;
  id?: string
}

function Navbar(){
    const [menu, setMenu] = useState(false);
    const { usuario, setToken, setUsuario } = useAuth();

    const navegar = useNavigate();
    const navegarPerfil = () => {
        navegar(`/perfil`);;
    }
    
    const {POST } = usePost<Usuario, RespuestaUsuario>("http://localhost:3000/auth/logout");

    const cerrarSesion = async () => {
        try {
            await POST();
            setToken(null);
            setUsuario(null);
            navegar("/login");
        } catch (err) {
            console.error("Error al cerrar sesión:", err);
        }
    }

    return(
        <>
            <Nav>
                <img src={logo} alt="logopagina"></img>
                <Enlace to="/home">Home</Enlace>
                <Enlace to="/coches">Coches</Enlace>
                <Enlace to="/usuarios">Usuarios</Enlace>
                <ContenedorDropdown>
                    <p>{usuario?.nombre || "Usuario"}</p>
                    <BotonDropdown onClick={() => setMenu(!menu)}>
                        <img src={fotousuario} alt="imagendefaultusuario"></img>▾
                    </BotonDropdown>

                    {menu && (
                        <OpcionesDropdown>
                            <Opcion onClick={navegarPerfil}>Perfil</Opcion>
                            <Opcion onClick={cerrarSesion}>Cerrar sesión</Opcion>
                        </OpcionesDropdown>
                    )}
                </ContenedorDropdown>
            </Nav>
            
        </>
    )
}
export default Navbar;