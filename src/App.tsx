import { Routes, Route, Navigate } from 'react-router';
import RutaPrivadas from './context/RutasPrivadas';

import Login from './components/Login';
import Registro from './components/Registro';
import Logout from './components/Logout';

import ListadoCoches from './layout/ListadoCoches';
import EditarCoche from './components/EditarCoche';
import NuevoCoche from './components/NuevoCoche';
import TarjetaCoche from './components/TarjetaCoche';

import PerfilUsuario from './components/PerfilUsuario';
import EditarUsuario from './components/EditarUsuario';
import ListadoUsuarios from './layout/ListadoUsuarios';
import NuevoUsuario from './components/NuevoUsuario';
import TarjetaUsuario from './components/TarjetaUsuario';

import PaginaNoEncontrada from './components/PaginaNoEncontrada';
import Home from './layout/Home';


function App(){
  return(
      <>
        <Routes>
          {/* PAGINA DEFAULT */}
            <Route path="/" element={<Navigate to="/login" />} />

          {/* RUTAS PUBLICAS */}
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />

          {/* RUTAS PRIVADAS */}
          <Route element={<RutaPrivadas />}>
              <Route path="/home" element={<Home />} />
              <Route path="/logout" element={<Logout />} />

              {/* COLECCION COCHES */}
                <Route path="/coches" element={<ListadoCoches />} />
                <Route path="/coches/nuevo" element={<NuevoCoche />} />
                <Route path="/coches/:id" element={<TarjetaCoche />} />
                <Route path="/coches/:id/editar" element={<EditarCoche />} />

              {/* COLECCION USUARIOS */}
                <Route path="/perfil" element={<PerfilUsuario />} />
                <Route path="/usuarios" element={<ListadoUsuarios />} />
                <Route path="/usuarios/nuevo" element={<NuevoUsuario />} />
                <Route path="/usuarios/:id" element={<TarjetaUsuario />} />
                <Route path="/usuarios/:id/editar" element={<EditarUsuario />} />
              
              {/* ERROR 404 -> SIN CONEXION */}
                <Route path="*" element={<PaginaNoEncontrada />} />
          </Route>
        </Routes>
    </>
  )
  
  
}
export default App;
