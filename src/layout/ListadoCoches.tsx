import styled from "@emotion/styled";
import Navbar from "../components/Navbar";
import useGet from "../components/CRUD/GET";
import useDelete from "../components/CRUD/DELETE";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { Theme } from "@emotion/react";
import ModalEliminar from "../components/ModalELiminar";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const ContenedorPagina = styled.div`
    display: grid;
    grid-template-rows: auto auto 1fr; /* nav, buscador, lista */
`
const Buscador = styled.div`
    margin: 30px 50px 0 50px;

    form {
        margin: 0;
    }

    input {
        width: 100%;
        max-width: 420px;
        box-sizing: border-box;
        height: 30px;
        padding: 0 10px;
        font-size: 16px;
        font-family: inherit;
        color: ${colores('colorLetraLogo')};
        background-color: ${colores('fondoBlanco')};
        border: 1px solid ${colores('fondoAzul')};
        border-radius: 10px;
    }

`
const ContenedorLista = styled.div`
    margin: 20px 50px 40px 50px;
    display: grid;
    grid-template-rows: auto 1fr;
    gap: 16px;
    border-radius: 5px;
    color: ${colores('colorLogo')};

    button{
        background-color: ${colores('colorLogo')};
        border-radius: 6px;
        border: none;
        color: ${colores('letrasBlancas')};
        padding: 8px 14px;
        font-size: 14px;
        font-weight: bold;
        font-family: inherit;
        cursor: pointer;
        transition: background-color 0.15s;
        text-align: center;

        &:hover {
            background-color: ${colores('fondoAzul')};
        }

        &:disabled {
            opacity: 0.45;
            cursor: not-allowed;
        }
    }

`
const TablaCoches = styled.table`
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    border: 1px solid ${colores('colorLogo')};
    border-radius: 12px;
    overflow: hidden;
    font-size: 15px;
    color: ${colores('colorLetraLogo')};

    th{
        background-color: ${colores('colorLogo')};
        color: ${colores('letrasBlancas')};
        text-align: left;
        padding: 14px 12px;
        font-size: 14px;
        white-space: nowrap;
    }

    td{
        padding: 12px;
        border-bottom: 1px solid rgba(93, 166, 240, 0.15);
    }

    tbody tr:hover {
        background-color: rgba(93, 166, 240, 0.15);
    }

    tbody tr:last-of-type td {
        border-bottom: none;
    }

    //recortamos las urls largas
    td:nth-of-type(7) {
        max-width: 160px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    td:last-of-type {
        white-space: nowrap;
    }

    td button {
        margin-right: 6px;
        padding: 6px 12px;
        background-color: ${colores('colorLogo')};

        &:hover {
            background-color: ${colores('fondoAzul')};
        }
    }

    td button:nth-child(2) {
        margin-right: 6px;
        background-color: #e1c31e;

        &:hover {
            background-color: #bfa619;
        }
    }

    td button:last-of-type {
        margin-right: 0;
        background-color: #dc2626;

        &:hover {
            background-color: #b91c1c;
        }
    }
`
const ListaBotones = styled.div`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
    align-items: center;
    text-align: center;
    color: ${colores('colorLogo')};

    span {
        min-width: 32px;
        padding: 6px 10px;
        font-weight: bold;
        border-radius: 8px;
    }

    p {
        margin: 0;
        color: ${colores('colorLetraLogo')};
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

    const [modalVisible, setModalVisible] = useState(false);
    const [cocheSeleccionado, setCocheSeleccionado] = useState<string | null>(null);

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
            setBusquedaAuto(urlBusqueda);
        }catch(err){
            console.error("No se pudo borrar la tarea", err);
        }
    }
    const abrirModalEliminar = (id: string) => {
        setCocheSeleccionado(id);
        setModalVisible(true);
    }

    const confirmarEliminar = async () => {
        if (!cocheSeleccionado) return;

        await botonEliminarCoche(cocheSeleccionado);
        setModalVisible(false);
        setCocheSeleccionado(null);
    }

    return(
        <>  
            <ContenedorPagina>
                <Navbar />
                <Buscador>
                    <form>
                        <input
                            placeholder="Buscar"
                            value={buscador}
                            onChange={(e) => setBuscador(e.target.value)}
                        />
                    </form>
                </Buscador>
                
                <ContenedorLista>
                    <ListaBotones>
                        <button onClick={botonNuevoCoche}>Añadir coche</button>
                        <button onClick={prev} disabled={!data?.links.prev}>Prev</button>
                        <span>{data?.meta.page ?? 1}</span>
                        <button onClick={next} disabled={!data?.links.next}>Next</button>
                        <p>
                            Mostrando {data?.data.length ?? 0} de {data?.meta.total ?? 0} coches
                        </p>
                    </ListaBotones>
                    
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
                                    <td colSpan={9}>No se encontraron coches</td>
                                </tr>
                            ) : data?.data.length === 0 ? (
                                <tr>
                                    <td colSpan={9}>No hay coches registrados</td>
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
                                    <button onClick={() => abrirModalEliminar(t._id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                    </TablaCoches>
                </ContenedorLista>
            </ContenedorPagina>

            {modalVisible && (
                <ModalEliminar
                    onClose={() => setModalVisible(false)}
                    onConfirmar={confirmarEliminar}
                />
            )}
        </>
    )
}
export default ListadoCoches;