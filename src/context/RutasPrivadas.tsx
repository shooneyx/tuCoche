import { Navigate, Outlet } from "react-router";
import useAuth from "./UseAuth";

function RutaPrivadas(){
    const {token} = useAuth();

    // Si no hay token, redirigimos al login
    if(token === null){
        return <Navigate to="/login" replace />;
    }

    // Si hay token, permitimos acceder a la ruta
    return <Outlet />;
}

export default RutaPrivadas;