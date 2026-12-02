# 🚗 TuCoche

TuCoche es un gestor de usuarios y sus coches. Este es el frontend que hace de panel gestor de información COMO ADMIN, solo se ha planteado hasta ahora desde el lado ADMIN.

## 📋 Funcionalidades

### Autenticación
- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Gestión de autenticación mediante Context API.
- Protección de rutas privadas.
- Si recargas se mantiene la sesión mediante LocalStorage.

### Gestión de coches
- Consultar el listado de coches.
- Buscar coches.
- Añadir nuevos coches.
- Ver información de un coche concreto.
- Editar y eliminar coches.

### Gestión de usuarios
- Consultar el listado de usuarios.
- Buscar usuarios.
- Registrar nuevos usuarios.
- Ver información de un usuario concreto.
- Editar y eliminar usuarios.
- Consultar el perfil personal y sus coches asociados.

### Interfaz
- 3 páginas: Home, Usuarios, Coches. Se conectan por el navbar
- Un drowdown con el avatar y funcionalidades.
- Dos formulario: registro y login
- Página default: login

## ⚙️ Instalación

**1. Clonar el repositorio**

```bash
git clone URL_DEL_REPOSITORIO
```

**2. Entrar en la carpeta del proyecto**

```bash
cd tuCoche
```

**3. Instalar las dependencias**

```bash
npm install
```

**4. Ejecutar la aplicación**

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173

---

## 🔗 Conexión con el backend

La aplicación necesita el backend de TuCoche en funcionamiento para poder realizar las operaciones.

Por defecto, el frontend realiza las peticiones a:

```text
http://localhost:3000
```

- El backend debe estar iniciado y permitir las peticiones desde el origen del frontend mediante la configuración CORS.
**OJO**: Puede que si lo abres desde otra ruta el CORS bloquee esa conexión, solo estan abiertos estos puertos desde el backend:
```text
http://127.0.0.1:5500,http://localhost:5500,http://localhost:3000,http://localhost:5173
```

- Endpoints principales:

| Operación | Endpoint |
|---|---|
| Registro | `POST /auth/register` |
| Inicio de sesión | `POST /auth/login` |
| Cierre de sesión | `POST /auth/logout` |
| Consultar coches | `GET /coches` |
| Consultar usuarios | `GET /usuarios` |
| Consultar perfil | `GET /usuarios/:id` |

**Importante:** Para que funcione la página debe estar levnatado el backend que se inicia con el siguiente comando:
```text
node src/index.js
```

## 👤 Usuario de ADMIN 

Las credenciales estan en una carpeta en .gitignore llamada "credencialesAdmin".

Para probar la aplicación:

1. Iniciar el backend.
2. Iniciar el frontend.
3. Acceder a la opción **Login** con las credenciales Admin.
4. Entramos en Home, la pagina de inicio y podemos emepzar a navegar por nuestra aplicación.

**OJO**: Si quieres crear un usuario, ten en cuenta lo siguiente que la contarseña debe tener:
- 8 caracteres.
- Una letra mayúscula.
- Una letra minúscula.
- Un número.
- Un carácter especial.
