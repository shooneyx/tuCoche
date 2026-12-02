import { useState } from "react";
import styled from '@emotion/styled';
import { Link, useNavigate } from 'react-router';
import usePost from "./CRUD/POST";
import useAuth from "../context/UseAuth";
import ContenedorForm from "../theme/ContenedorForm";
import type { Theme } from "@emotion/react";

const colores = (propiedad: keyof Theme['colors']) =>
  ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Avatar = styled.div`
  position: absolute;
  top: -55px;
  left: 50%;
  transform: translateX(-50%);
  width: 110px;
  height: 110px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 12px solid ${colores('bordeAzul')};
  background-color: ${colores('colorLogo')};
  color: ${colores('letrasBlancas')};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Boton = styled.button`
  background-color: ${colores('colorLogo')};
  border: none;
  border-radius: 4px;
  color: ${colores('letrasBlancas')};
  height: 52px;
  font-size: 15px;
  font-weight: bold;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    background-color: ${colores('azulTabla')};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const EnlaceRegistro = styled(Link)`
  color: ${colores('colorLogo')};
  text-decoration: none;
  align-self: center;

  &:hover {
    color: ${colores('azulTabla')};
  }
`;

type Usuario = {
  correo: string,
  contrasena: string,
}
type RespuestaUsuario = {
  mensaje: string,
  token: string,
  usuario: DatosUsuario;
}
type DatosUsuario = {
  id: string,
  nombre: string,
  correo: string,
  rol: string,
  fechaNacimiento?: string;
}

function FormularioLogin(){
  const [correo, setCorreo] = useState(""); //estado -> input titulo
  const [contrasena, setContrasena] = useState(""); //estado -> input descripcion

  //const location = useLocation(); //para saber en qué pagina esta el usuario
  //const isLogin = location.pathname === '/login';

  const {POST, isLoading, error } = usePost<Usuario, RespuestaUsuario>("http://localhost:3000/auth/login");

  const navegar = useNavigate();

  const { login } = useAuth();  //obtiene el login del context

  const enviarDatos = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const datos = {
      correo,
      contrasena
    }

    try {
      if (datos.correo.trim() === "" || datos.contrasena.trim() === "") {
        return;
      }

      const respuestaUsuario = await POST(datos);
      login(respuestaUsuario.token, respuestaUsuario.usuario);

      setCorreo("");
      setContrasena("");

      navegar("/home")

    } catch (err) {
      console.error("No se ha podido hacer", err);
    }
  };

  return (
    <>
      <ContenedorForm>
        <Avatar aria-hidden="true">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1z" />
          </svg>
        </Avatar>

        <h1>Iniciar Sesión</h1>
        <form onSubmit={enviarDatos} onKeyDown={(e) => {if (e.key === "Enter") {e.preventDefault();}}}>
          <div>
            <label>
              Correo
              <input
                value={correo}
                type="email"
                onChange={(e) => setCorreo(e.target.value)}
                maxLength={254}
                required
              />
            </label>

            <label>
              Contraseña
              <input
                value={contrasena}
                type="password"
                onChange={(e) => setContrasena(e.target.value)}
                minLength={8}
                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}"
                title="Debe contener al menos una mayúscula, una minúscula, un número y un carácter especial"
                required
              />
            </label>
            
            {isLoading && <p>Cargando...</p>}
            {error && <p>Error: {error}</p>}

            <EnlaceRegistro to="/registro">¿Aún no tienes una cuenta?</EnlaceRegistro>

            <Boton type="submit">Login</Boton>

          </div>
        </form>
      </ContenedorForm>
    </>
  );
}
export default FormularioLogin;