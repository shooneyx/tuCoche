import { useState } from "react";
import useAuth from "../../context/UseAuth";

//T --> represneta datos enviados, R --> datos recibidos
function usePut<T, R>(url:string) {
    const [isLoadingPut, setIsLoadingPut] = useState(false);
    const [errorPut, setErrorPut] = useState<string | null>(null);

    const { token } = useAuth();

    async function PUT(datos:T){
        setIsLoadingPut(true);
        setErrorPut(null);

        try{
            const respuesta = await fetch(url, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                method: "PUT",
                body: JSON.stringify(datos),
            })

            if (!respuesta.ok) throw new Error("Error HTTP"); //comrpueba si la peticin ha salido bien
            const json: R = await respuesta.json();
            return json;

        } catch(err){
            const mensaje = err instanceof Error ? err.message : "Error al hacer PUT";
            setErrorPut(mensaje);
            throw err;
        } finally {
            setIsLoadingPut(false);
        }
    }

return { PUT, isLoadingPut, errorPut }}

export default usePut;