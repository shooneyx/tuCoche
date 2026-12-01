import { useState } from "react";
import styled from '@emotion/styled';
import { useNavigate } from 'react-router';
import usePost from "./CRUD/POST";
import useAuth from "../context/UseAuth";

const Boton = styled.button`
  background-color: #5CBEFF;
  border: 1px solid #5CBEFF;
  color: #ffff;
  padding: 5px;
`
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

  const { setToken, setUsuario } = useAuth(); //(token)obtiene token actual | actualiza token | accede al conexto compartido entre componentes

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
      setToken(respuestaUsuario.token);
      setUsuario(respuestaUsuario.usuario);

      setCorreo("");
      setContrasena("");

      navegar("/home")

    } catch (err) {
      console.error("No se ha podido hacer", err);
    }
  };

  if (isLoading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <div>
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

            <Boton type="submit">Login</Boton>

          </div>
        </form>
      </div>
    </>
  );
}
export default FormularioLogin;