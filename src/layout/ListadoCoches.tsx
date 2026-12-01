import styled from "@emotion/styled";
import Navbar from "../components/Navbar";
import useGet from "../components/CRUD/GET";
import useDelete from "../components/CRUD/DELETE";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

const ContenedorPagina = styled.div`
    display: grid;
    grid-template-rows: 50px 1fr auto; //nav, main, footer

`
const ContenedorLista = styled.div`
    margin: 30px 50px 10px 50px;
    display: grid;
    grid-template-rows: 50px, auto; //boton, panelLista

    button{
        background-color: #5CBEFF;
        border-radius: 5px;
        border: 1px solid #5CBEFF;
        color: #ffff;
        padding: 8px;
        justify-self: start;
        margin-bottom: 10px;
    }

`
const TablaCoches = styled.table`
    border-collapse: collapse;
    border: 1px solid #5CBEFF;
    justify-content: center;

    th{
        border: 1px solid #5CBEFF;
        align-items: center;
    }

    td{
        padding-left: 5px;
        border: 1px solid #5CBEFF;
    }
`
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

type RespuestaCoche = { //usamos los links del servidor para usarlos en un boton para la tabla
    links: {
        prev: string | null;
        next: string | null;
    }
    meta: {
        total: number;
        page: number;
    }
    data: Coche[];
};



function ListadoCoches(){
    const [buscador, setBuscador] = useState("");
    const [busquedaAuto, setBusquedaAuto] = useState("");
    const [url, setUrl] = useState("http://localhost:3000/coches");
    //encodeURIComponent: Codifica el texto buscado para que los espacios y caracteres especiales no den problemas en la url
    const urlBusqueda = busquedaAuto ? `http://localhost:3000/coches?q=${encodeURIComponent(busquedaAuto)}`: url;

    const { data, isLoading, error } = useGet<RespuestaCoche>(urlBusqueda);
    const { DELETE, isLoadingDelete, errorDelete } = useDelete();

    useEffect(() => {
        const temp = setTimeout(() => {
            setBusquedaAuto(buscador);
        }, 400);

        return () => clearTimeout(temp);

    }, [buscador]);

    const next = () => {
        const dataNext = data?.links.next;

        if(!dataNext){ //si no existe o es null
            return;
        } else{
            setUrl(dataNext);
        }
       
    }
    const prev = () => {
        const dataPrev = data?.links.prev;

        if(!dataPrev){ //si no existe o es null
            return;
        } else{
            setUrl(dataPrev);
        }
       
    }
    const navegar = useNavigate();
    const botonNuevoCoche = () =>{
        navegar("/coches/nuevo")
    }
    const botonVerCoche = (id: string) =>{
        navegar(`/coches/${id}`)
    }
    const botonEditarCoche = (id: string) => {
        navegar(`/coches/${id}/editar`);
    }
    const botonEliminarCoche = async (id: string) =>{
        try{
            await DELETE(`http://localhost:3000/coches/${id}`);
            //actualizamos la lista tras eliminarlo
            setUrl("http://localhost:3000/coches");
        }catch(err){
            console.error("No se pudo borrar la tarea", err);
        }
    }

    return(
        <>  
            <ContenedorPagina>
                <Navbar />
                <div>
                    <form>
                        <input
                            placeholder="Buscar"
                            value={buscador}
                            onChange={(e) => setBuscador(e.target.value)}
                        />
                    </form>
                </div>
                
                <ContenedorLista>
                    <button onClick={botonNuevoCoche}>Añadir coche</button>
                    <button onClick={prev} disabled={!data?.links.prev}>Prev</button>
                    <span>{data?.meta.page ?? 1}</span>
                    <button onClick={next} disabled={!data?.links.next}>Next</button>
                    <p>
                        Mostrando {data?.data.length ?? 0} de {data?.meta.total ?? 0} coches
                    </p>
                    
                    <TablaCoches>
                        <thead>
                            <tr>
                                <th>Marca</th>
                                <th>Modelo</th>
                                <th>Año de Creación</th>
                                <th>Precio</th>
                                <th>Fecha de Matriculación</th>
                                <th>Combustible</th>
                                <th>Imagen</th>
                                <th>Propietario</th> 
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={9}>Cargando...</td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan={9}>Error: {error}</td>
                            </tr>
                        ) : isLoadingDelete ? (
                            <tr>
                                <td colSpan={9}>Eliminando coche...</td>
                            </tr>
                        ) : errorDelete ? (
                            <tr>
                                <td colSpan={9}>Error: {errorDelete}</td>
                            </tr>
                        ) : data?.data.length === 0 && busquedaAuto ? (
                                <tr>
                                    <td colSpan={6}>No se encontraron coches</td>
                                </tr>
                            ) : data?.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>No hay coches registrados</td>
                                </tr>
                        ) : data?.data.map(t => (
                            <tr key={t._id}>
                                <td>{t.marca}</td>
                                <td>{t.modelo}</td>
                                <td>{t.ano}</td>
                                <td>{t.precio}</td>
                                <td>{t.fechaMatriculacion}</td>
                                <td>{t.combustible}</td>
                                <td>{t.urlImagen}</td>
                                <td>{t.usuario}</td>
                                <td>
                                    <button onClick={() => botonVerCoche(t._id)}>Ver</button>
                                    <button onClick={() => botonEditarCoche(t._id)}>Editar</button>
                                    <button onClick={() => botonEliminarCoche(t._id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                    </TablaCoches>
                </ContenedorLista>
            </ContenedorPagina>
        </>
    )
}
export default ListadoCoches;