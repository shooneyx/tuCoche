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
    combustible: string;
};

type Usuario = {
    id: string;
    nombre: string,
    correo: string,
    rol: string,
    fechaNacimiento?: string;
    coches: Coche[];
}

type RespuestaUsuario = {
    links: {
        prev: string | null;
        next: string | null;
    }
    meta: {
        total: number;
        page: number;
    }
    token: string,
    data: Usuario[];
}


function ListadoUsuarios(){
    const [buscador, setBuscador] = useState("");
    const [busquedaAuto, setBusquedaAuto] = useState("");
    const [url, setUrl] = useState("http://localhost:3000/usuarios");
     const urlBusqueda = busquedaAuto ? `http://localhost:3000/usuarios?q=${encodeURIComponent(busquedaAuto)}`: url;

    const { data, isLoading, error } = useGet<RespuestaUsuario>(urlBusqueda);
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

    const botonNuevoUsuario = () =>{
        navegar("/usuarios/nuevo")
    }
    const botonVerUsuario = (id: string) =>{
        navegar(`/usuarios/${id}`)
    }
    const botonEditarUsuario = (id: string) => {
        navegar(`/usuarios/${id}/editar`);
    }
    const botonEliminarUsuario = async (id: string) =>{
        try{
            await DELETE(`http://localhost:3000/usuarios/${id}`);
            //actualizamos la lista tras eliminarlo
            setUrl("http://localhost:3000/usuarios");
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
                    <button onClick={botonNuevoUsuario}>Añadir usuario</button>
                    <button onClick={prev} disabled={!data?.links.prev}>Prev</button>
                    <span>{data?.meta.page ?? 1}</span>
                    <button onClick={next} disabled={!data?.links.next}>Next</button>
                    <p>
                        Mostrando {data?.data.length ?? 0} de {data?.meta.total ?? 0} coches
                    </p>
                    <TablaCoches>
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Rol</th>
                                <th>Fecha de Nacimiento</th>
                                <th>Sus coches</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan={6}>Cargando...</td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan={6}>Error al cargar los usuarios</td>
                                </tr>
                            ) : isLoadingDelete ? (
                                <tr>
                                    <td colSpan={6}>Eliminando usuario...</td>
                                </tr>
                            ) : errorDelete ? (
                                <tr>
                                    <td colSpan={6}>Error al eliminar usuario</td>
                                </tr>
                            ) : data?.data.length === 0 && busquedaAuto ? (
                                <tr>
                                    <td colSpan={6}>No se encontraron usuarios</td>
                                </tr>
                            ) : data?.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>No hay usuarios registrados</td>
                                </tr>
                            ) : data?.data.map(t => (
                                <tr key={t.id}>
                                    <td>{t.nombre}</td>
                                    <td>{t.correo}</td>
                                    <td>{t.rol}</td>
                                    <td>{t.fechaNacimiento}</td>
                                    <td>
                                        {t.coches.map(coche => (
                                            <div key={coche._id}>
                                                {coche.marca} {coche.modelo}
                                            </div>
                                        ))}
                                    </td>
                                    <td>
                                        <button onClick={() => botonVerUsuario(t.id)}>Ver</button>
                                        <button onClick={() => botonEditarUsuario(t.id)}>Editar</button>
                                        <button onClick={() => botonEliminarUsuario(t.id)}>Eliminar</button>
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
export default ListadoUsuarios;