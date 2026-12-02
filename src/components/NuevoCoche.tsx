import { useNavigate } from "react-router";
import usePost from "./CRUD/POST";
import { useState } from "react";
import ContenedorForm from "../theme/ContenedorForm";
import type { Theme } from '@emotion/react';
import styled from "@emotion/styled";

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

type Coche = {
    marca: string,
    modelo: string,
    ano: string,
    precio: string,
    fechaMatriculacion: string,
    combustible: string,
    urlImagen?: string | null;
}

type RespuestaCoche = { //usamos los links del servidor para usarlos en un boton para la tabla
    links: {
        prev: string | null;
        next: string | null;
    }
    data: Coche[];
};


type Props = {
    datosAnteriores?: Coche
};
  
function NuevoCoche( {datosAnteriores}:Props ){
    const [marca, setMarca] = useState(datosAnteriores?.marca || ""); //estado -> input titulo
    const [modelo, setModelo] = useState(datosAnteriores?.modelo || ""); //estado -> input descripcion
    const [ano, setAno] = useState(datosAnteriores?.ano || ""); //estado -> input responsable 
    const [precio, setPrecio] = useState(datosAnteriores?.precio || ""); //estado -> input titulo
    const [fechaMatriculacion, setFechaMatriculacion] = useState(datosAnteriores?.fechaMatriculacion || ""); //estado -> input descripcion
    const [combustible, setCombustible] = useState(datosAnteriores?.combustible || ""); //estado -> input responsable 
    const [urlImagen, setUrlImagen] = useState(datosAnteriores?.urlImagen || ""); //estado -> input responsable 

    const {POST, isLoading, error } = usePost<Coche, RespuestaCoche>("http://localhost:3000/coches");

    const navegar = useNavigate();

    const guardarCoche = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const datos = {
            marca, 
            modelo, 
            ano,
            precio, 
            fechaMatriculacion,
            combustible,
            urlImagen
        }

        try {
            //1º valida
            if (datos.marca.trim() === "" || datos.modelo.trim() === "" || datos.ano.trim() === "" || datos.precio.trim() === "" || datos.fechaMatriculacion.trim() === "" || datos.combustible.trim() === "") {
                return;
            }

            //2º espera a los datos de post
            await POST(datos);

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
            console.error("No se pudo guardar la tarea", err);
        }
    };

    const botonVolver = () =>{
        navegar("/coches")
    }

    if (isLoading) return <p>Cargando...</p>;
    if (error) return <p>Error: {error}</p>;

    //funcion onkeydown -> // Evita que al pulsar Enter se envíe el formulario automáticamente
    return (
        <>
        <ContenedorForm>
            <h1>Crear nuevo Coche</h1>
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
                        Año de fabricación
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
                        Fecha de matriculación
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
                    <Boton onClick={botonVolver}>Volver</Boton>

                </div>
            </form>
        </ContenedorForm>
        </>
    );
}
export default NuevoCoche;