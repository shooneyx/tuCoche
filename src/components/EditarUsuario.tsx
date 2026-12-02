import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import useGet from "./CRUD/GET";
import usePut from "./CRUD/PUT";
import styled from "@emotion/styled";
import type { Theme } from '@emotion/react';
import ContenedorForm from "../theme/ContenedorForm";

const colores = (propiedad: keyof Theme['colors']) => ({ theme }: { theme: Theme }) => theme.colors[propiedad];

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

function EditarUsuario(){
    const [nombre, setNombre] = useState(""); 
    const [correo, setCorreo] = useState(""); 
    const [contrasena, setContrasena] = useState(""); 
    const [fechaNacimiento, setFechaNacimiento] = useState(""); 

    const navegar = useNavigate();
    const {id} = useParams();
    const {data, isLoading, error } = useGet<DatosUsuario>(`http://localhost:3000/usuarios/${id}`); //datos anteriroes guardados en data
    const {PUT, isLoadingPut, errorPut } = usePut<DatosUsuario, RespuestaUsuario>(`http://localhost:3000/usuarios`);

    useEffect(() => {
        if (data) {
            setNombre(data.nombre);
            setCorreo(data.correo);
            setContrasena(data.contrasena);
            setFechaNacimiento(data.fechaNacimiento?.split("T")[0] || "");
        }
    }, [data]);

    const enviarDatos = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!id) return;
        const datos: DatosUsuario = {
            id,
            nombre,
            correo,
            contrasena,
            fechaNacimiento
        }

        try {
            if (datos.nombre.trim() === "" || datos.correo.trim() === "" || datos.contrasena.trim() === "") {
                return;
            }

            await PUT(datos);

            setCorreo("");
            setContrasena("");
            setNombre("");

            navegar("/usuarios")

        } catch (err) {
            console.error("No se ha podido guardar el usuario", err);
        }
    };

    const botonVolver = () =>{
        navegar("/usuarios")
    }

    if (error) return <p>Error: {error}</p>;
    if (isLoadingPut) return <p>Cargando...</p>;
    if (errorPut) return <p>Error: {errorPut}</p>;

    return (
        <>
            <ContenedorForm>
                {isLoading ?
                <p>Cargando...</p>
                : data ?

                <div>
                    <h1>Editar Usuario</h1>
                    <form 
                        onSubmit={enviarDatos}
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

                        <Boton type="submit">Guardar cambios</Boton>
                        <Boton type="button" onClick={botonVolver}>Volver</Boton>
                        
                    </div>
                    </form>
                </div>
                : <p>No se ha encontrado el usuario que busca</p>
                }
            </ContenedorForm>
        </>
    );
}
export default EditarUsuario;