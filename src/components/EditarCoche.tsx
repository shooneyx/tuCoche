import { useNavigate } from "react-router";
import usePut from "./CRUD/PUT";
import useGet from "./CRUD/GET";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import ContenedorForm from "../theme/ContenedorForm";
import type { Theme } from '@emotion/react';
import styled from "@emotion/styled";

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

type Coche = {
    marca: string,
    modelo: string,
    ano: number,
    precio: number,
    fechaMatriculacion: string,
    combustible: string,
    urlImagen?: string | null,
    id?: string,
}

type RespuestaCoche = { //usamos los links del servidor para usarlos en un boton para la tabla
    links: {
        prev: string | null;
        next: string | null;
    }
    data: Coche[];
};

function EditarCoche( ){
    const [marca, setMarca] = useState(""); 
    const [modelo, setModelo] = useState(""); 
    const [ano, setAno] = useState("");
    const [precio, setPrecio] = useState("");
    const [fechaMatriculacion, setFechaMatriculacion] = useState("");
    const [combustible, setCombustible] = useState(""); 
    const [urlImagen, setUrlImagen] = useState(""); 

    const { id } = useParams();
    const {data, isLoading, error } = useGet<Coche>(`http://localhost:3000/coches/${id}`); //datos anteriroes guardados en data
    const {PUT, isLoadingPut, errorPut } = usePut<Coche, RespuestaCoche>(`http://localhost:3000/coches`);

    const navegar = useNavigate();

    //para traer el los datos anteriores del get y cambiamos el estado de ellos para ya etsar rellenados
    useEffect(() => {
        if (data) {
            setMarca(data.marca);
            setModelo(data.modelo);
            setAno(data.ano.toString());
            setPrecio(data.precio.toString());
            setFechaMatriculacion(data.fechaMatriculacion);
            setCombustible(data.combustible);
            setUrlImagen(data.urlImagen || "");
        }
    }, [data]);

    const guardarCoche = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!id) return;
        const datos: Coche = {
            id,
            marca, 
            modelo, 
            ano: Number(ano),
            precio: Number(precio), 
            fechaMatriculacion,
            combustible,
            urlImagen
        }

        try {
            //1º valida
            if (datos.marca.trim() === "" || datos.modelo.trim() === "" || datos.ano < 1885  || datos.precio <= 0 || datos.fechaMatriculacion.trim() === "" || datos.combustible.trim() === "") {
                return;
            }

            //2º espera a los datos de post
            await PUT(datos);

            //3º limpia pantalla
            setMarca("");
            setModelo("");
            setAno("");
            setPrecio("");
            setFechaMatriculacion("");
            setCombustible("");
            setUrlImagen("");

             //4º redirige a panel coches
            navegar("/coches");

        } catch (err) {
            console.error("No se pudo guardar el coche", err);
        }
    };

    const botonVolver = () =>{
        navegar("/coches")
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
                    <h1>Editar Coche</h1>
                    <form 
                    onSubmit={guardarCoche}
                    onKeyDown={(e) => {if (e.key === "Enter") {e.preventDefault();}}}
                    >
                    <div>
                        <label>
                        Marca
                        <input
                            type="text"
                            value={marca}
                            onChange={(e) => setMarca(e.target.value)}
                            required
                            minLength={2}
                            maxLength={40}
                        />
                        </label>

                        <label>
                        Modelo
                        <input
                            type="text"
                            value={modelo}
                            onChange={(e) => setModelo(e.target.value)}
                            required
                            minLength={1}
                            maxLength={60}
                        />
                        </label>

                        <label>
                        Año de Creación del Coche
                        <input
                            type="number"
                            value={ano}
                            onChange={(e) => setAno(e.target.value)}
                            required
                            min={1886}
                            max={2100}
                            step={1}
                        />
                        </label>

                        <label>
                        Precio(€)
                        <input
                            type="number"
                            value={precio}
                            onChange={(e) => setPrecio(e.target.value)}
                            required
                            min={0}
                            step="any"
                        />
                        </label>

                        <label>
                        Fecha de Matriculación
                        <input
                            type="date"
                            value={fechaMatriculacion}
                            onChange={(e) => setFechaMatriculacion(e.target.value)}
                            required
                            max={new Date().toISOString().split("T")[0]}
                        />
                        </label>

                        <label>
                        Combustible
                            <select
                                value={combustible}
                                onChange={(e) => setCombustible(e.target.value)}
                                required
                            >
                                <option value="">Selecciona un combustible</option>
                                <option value="gasolina">Gasolina</option>
                                <option value="diesel">Diésel</option>
                                <option value="electrico">Eléctrico</option>
                                <option value="hibrido">Híbrido</option>
                            </select>
                        </label>

                        <label>
                        Añade una imagen del coche
                        <input
                            type="url"
                            value={urlImagen}
                            onChange={(e) => setUrlImagen(e.target.value)}
                        />
                        </label>

                        <Boton type="submit">Guardar</Boton>
                        <Boton type="button" onClick={botonVolver}>Volver</Boton>
                    </div>
                    </form>
                </div>
                : <p>No se han encontrado el coche que busca</p>
                }
        </ContenedorForm>
        </>
    );
}
export default EditarCoche;