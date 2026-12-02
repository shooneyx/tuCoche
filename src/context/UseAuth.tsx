import { useContext } from "react";
import { AuthContext } from "./AuthContext";

//funcion para poder acceder a los datos de token y poder usarlos
function useAuth(){
    const datosToken = useContext(AuthContext);

    if (datosToken === null){
        throw new Error ("No tiene autorización");
    } 

   const {token, setToken, usuario, setUsuario, isAutenticado, login, logout} = datosToken;

    return(
        {token, setToken, usuario, setUsuario, isAutenticado, login, logout}
    )
}
export default useAuth;