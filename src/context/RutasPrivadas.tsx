import { Navigate, Outlet } from "react-router";
import useAuth from "./UseAuth";

function RutaPrivadas(){
    const {isAutenticado} = useAuth();

    // Si no hay token, redirigimos al login
    if(!isAutenticado){
        return <Navigate to="/login" replace />;
    }

    // Si hay token, permitimos acceder a la ruta
    return <Outlet />;
}

export default RutaPrivadas;