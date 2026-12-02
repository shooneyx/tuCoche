import { useState } from "react";
import styled from '@emotion/styled';
import {useNavigate, Link } from 'react-router';
import usePost from "./CRUD/POST";
import type { Theme } from "@emotion/react";
import ContenedorForm from "../theme/ContenedorForm";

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
  correo: string,
  rol: string,
  fechaNacimiento?: string;
}

function FormularioRegistro(){
    const [nombre, setNombre] = useState(""); 
    const [correo, setCorreo] = useState(""); 
    const [contrasena, setContrasena] = useState(""); 
    const [fechaNacimiento, setFechaNacimiento] = useState(""); 

    const {POST, isLoading, error } = usePost<Usuario, RespuestaUsuario>("http://localhost:3000/auth/register");

    const navegar = useNavigate();

    const enviarDatos = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const datos = {
            nombre,
            correo,
            contrasena,
            fechaNacimiento
        }

        try {
            if (datos.nombre.trim() === "" || datos.correo.trim() === "" || datos.contrasena.trim() === "") {
            return;
            }

            await POST(datos);

            setCorreo("");
            setContrasena("");

            navegar("/login")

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
            <h1>Registrarse</h1>
            <form onSubmit={enviarDatos} onKeyDown={(e) => {if (e.key === "Enter") {e.preventDefault();}}}>
            <div>
                <label>
                Nombre
                <input
                    value={nombre}
                    type="text"
                    onChange={(e) => setNombre(e.target.value)}
                    minLength={2}
                    maxLength={50}
                    required
                />
                </label>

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

                <label>
                Fecha Nacimiento
                <input
                    type="date"
                    id="fechaNacimiento"
                    name="fechaNacimiento"
                    value={fechaNacimiento}
                    onChange={(e) => setFechaNacimiento(e.target.value)}
                />
                </label>

                {isLoading && <p>Cargando...</p>}
                {error && <p>Error: {error}</p>}

                <EnlaceRegistro to="/login">Ya tienes una cuenta?</EnlaceRegistro>

                <Boton type="submit">Registrar</Boton>

            </div>
            </form>
        </ContenedorForm>
        </>
    );
}
export default FormularioRegistro;