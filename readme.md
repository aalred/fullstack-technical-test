# PokeApp - Prueba Técnica Fullstack

## Descripción del Proyecto

Este proyecto es parte de una prueba técnica solicitada para el proceso de selección de FILUP. El proyecto contempla los módulos y requerimientos solicitados en la documentación proporcionada para evaluar mis conocimientos y habilidades.

## Guía de Instalación

Sigue estos pasos para configurar y ejecutar el proyecto localmente.

### 1. Prerrequisitos

*   Node.js (se recomienda v18 o superior)
*   npm
*   Una base de datos MongoDB (puedes usar una instancia local o un servicio en la nube como MongoDB Atlas)

### 2. Configuración del Backend

1.  Navega al directorio del backend:
    ```bash
    cd backend-pokeapp
    ```

2.  Crea un archivo `.env` copiando el archivo de ejemplo:
    ```bash
    cp .env.example .env
    ```

3.  Abre el nuevo archivo `.env` y completa las variables de entorno requeridas:
    *   `PORT`: El puerto para el servidor backend (ej., `5000`).
    *   `MONGODB_URI`: Tu cadena de conexión de MongoDB.
        *   *Ejemplo:* `mongodb+srv://<user>:<password>@cluster.mongodb.net/yourDatabase?retryWrites=true&w=majority`

### 3. Configuración del Frontend

1.  Navega al directorio del frontend desde la raíz:
    ```bash
    cd frontend-pokeapp
    ```

2.  Crea un archivo de entorno local copiando el de ejemplo:
    ```bash
    cp .env.example .env
    ```

3.  Abre el nuevo archivo `.env` y configura la URL de la API. Debe apuntar a tu servidor backend.
    *   `VITE_API_URL`: `http://localhost:<PUERTO_BACKEND>/api` (reemplaza `<PUERTO_BACKEND>` con el puerto que configuraste en el `.env` del backend, ej., `http://localhost:5000/api`).

### 4. Instalar Dependencias y Ejecutar

1.  Vuelve al directorio raíz del proyecto.
    ```bash
    cd ..
    ```

2.  Instala las dependencias de la raíz del proyecto:
    ```bash
    npm install
    ```

3.  Ejecuta el proyecto. Este comando se encargará de instalar las dependencias de cada subproyecto (frontend y backend) y luego los iniciará:
    ```bash
    npm start
    ```