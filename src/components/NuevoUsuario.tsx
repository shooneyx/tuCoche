import { useState } from "react";
import styled from '@emotion/styled';
import {useNavigate } from 'react-router';
import usePost from "./CRUD/POST";
import type { Theme } from '@emotion/react';
import ContenedorForm from "../theme/ContenedorForm";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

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

function NuevoUsuario(){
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

            setNombre("");
            setCorreo("");
            setContrasena("");

            navegar("/usuarios")

        } catch (err) {
            console.error("No se ha podido hacer", err);
        }
    };

    const botonVolver = () =>{
        navegar("/usuarios")
    }

    if (isLoading) return <p>Cargando...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
        <ContenedorForm>
            <h1>Registrar nuevo usuario</h1>
            <form onSubmit={enviarDatos}
            onKeyDown={(e) => {if (e.key === "Enter") {e.preventDefault();}}}
            >
            <div>
                <label>
                Nombre
                <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    minLength={2}
                    maxLength={50}
                    required
                />
                </label>

                <label>
                Correo
                <input
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    maxLength={254}
                    required
                />
                </label>

                <label>
                Contraseña
                <input
                    type="password"
                    value={contrasena}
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
                
                <Boton type="submit">Registrar</Boton>
                <Boton onClick={botonVolver}>Volver</Boton>

            </div>
            </form>
        </ContenedorForm>
        </>
    );
}
export default NuevoUsuario;