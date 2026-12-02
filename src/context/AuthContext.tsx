import { createContext, useEffect } from "react";
import { useState } from "react";

//tipamos los token aunque los tenemos en usestate para poder usarlos en context porque esta fuera de la funcion
type Usuario = {
    id: string,
    nombre: string,
}
type Token = { 
    token: string | null;
    setToken: React.Dispatch<React.SetStateAction<string | null>>; 
    usuario: Usuario | null;
    setUsuario: React.Dispatch<React.SetStateAction<Usuario | null>>;
    isAutenticado: boolean;                              
    login: (token: string, usuario: Usuario) => void;  
    logout: () => void; 
}
type Props = {
    children: React.ReactNode;
}

export const AuthContext = createContext<Token | null>(null);

//crear contexto donde se puede usar useconext
function AuthProvider({children}:Props){
    const [usuario, setUsuario] = useState<Usuario | null>(() => {
        const usuarioGuardado = localStorage.getItem("usuario");
        return usuarioGuardado ? JSON.parse(usuarioGuardado) : null; //lo recuperamos como objeto
    });
    const [token, setToken] = useState<string | null>(() => { 
        return localStorage.getItem("token"); //para guardar el token por si recargas la pagina
    });
    const [isAutenticado, setIsAutenticado] = useState<boolean>(() => {
        return localStorage.getItem("token") !== null;
    });

    useEffect(() => {
        if (usuario !== null) {
            localStorage.setItem("usuario", JSON.stringify(usuario));
        } else {
            localStorage.removeItem("usuario");
        }
    }, [usuario]);

    useEffect(() =>{ //si se actualiza el token, cambia el localsotrage tambien
        if(token !== null){
            localStorage.setItem("token", token);
        } else{
            localStorage.removeItem("token");
        }

    },[token])

    const login = (nuevoToken: string, nuevoUsuario: Usuario) => {
        setToken(nuevoToken);
        setUsuario(nuevoUsuario);
        setIsAutenticado(true);
    }

    const logout = () => {
        setToken(null);
        setUsuario(null);
        setIsAutenticado(false);
    }

    return(
        <AuthContext.Provider value={{token, setToken, usuario, setUsuario, isAutenticado, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;