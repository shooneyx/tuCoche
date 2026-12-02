import styled from "@emotion/styled";
import Navbar from "../components/Navbar";
import useGet from "../components/CRUD/GET";
import useDelete from "../components/CRUD/DELETE";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { Theme } from "@emotion/react";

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
            setBusquedaAuto(urlBusqueda);
        }catch(err){
            console.error("No se pudo borrar la tarea", err);
        }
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
                        <button onClick={botonNuevoUsuario}>Añadir usuario</button>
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