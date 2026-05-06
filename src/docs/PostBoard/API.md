# API
La APIRest contiene todos los endpoints necesarios para la ejecución primordial de las acciones relacionados a los "PostBoard" del sistema.

Entre estas acciones encontramos 3 tipos dependiendo del nivel de permisos que necesitaremos para acceder a ellos: Públicas, Autenticación Básica, Autenticación Administrador

# Código
Todos los endpoints descritos a continuación puedes encontrarlos dentro de la dirección: `backend/routes/api.php`.

## Tipos de Ruta
### Públicas
La funcionalidad de `PostBoard` no cuenta con rutas públicas

¿No entiendes qué quiere decir *Ruta Pública*? Revisa la documentación oficial: [Ruta Pública](../index.md "Enlace de documentación Ruta-Pública")

### Autenticación Básica
Entre las rutas que requieren una Autenticación Básica en la funcionalidad `PostBoard` encontramos los siguientes `Endpoints`:

- **GET**
    - `/post-board/{id}`
        - ***class:*** PostBoardController
        - ***method:*** show
        - ***purpose:*** Retornar únicamente la información de un *"tablón de anuncios"* específico en base al id
        - ***@param:*** string $id
        - ***@return:*** \Illuminate\Http\JsonResponse {array $data} - Información de los registros post-board
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /post-board/{id}](../PostBoard/API/GET.md#métodos "Enlace de documentación del Endpoint /post-board/{id}")

    - `/post-board-model/{type}/{id}`
        - ***class:*** PostBoardController
        - ***method:*** showByModel
        - ***purpose:*** Retornar únicamente la información de un *"tablón de anuncios"* específico en base al *"post_boardable_id"* y *"post_boardable_type"*
        - ***@param:*** string $id
        - ***@return:*** \Illuminate\Http\JsonResponse {array $data} - Información de los registros post-board
        - **Documentación:** [GET : /post-board-model/{type}/{id}](../PostBoard/API/GET.md#métodos "Enlace de documentación del Endpoint /post-board-model/{type}/{id}")

¿No entiendes qué quiere decir *Autenticación Básica*? Revisa la documentación oficial: [Autenticación Básica](../index.md "Enlace de documentación Autenticación-Básica")


### Autenticación Administrador
Entre las rutas que requieren una Autenticación Administrador en la funcionalidad `Worker` encontramos los siguientes endpoints:

- **GET**
    - `/post-boards`
        - ***class:*** PostBoardController
        - ***method:*** index
        - ***purpose:*** Retornar la información de un "trabajador" específico del sistema.
        - ***@param:*** `string $id` Identificar única del "worker" a retornar
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /post-boards](../PostBoard/API/GET.md#métodos "Enlace de documentación del Endpoint /worker/{id}")

- **POST**
    - `/insert-post-board'`
        - ***class:*** PostBoardController
        - ***method:*** store
        - ***purpose:*** Registrar un nuevo "Tablón de anuncios" dentro del sistema
        - ***@param:*** `\App\Http\Requests\PostBoard\CreatePostBoardRequest $request` $request - Información de registro del tablón de anuncios
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
        - **HTTP::Response** *201 (CREATED)*
        - **Documentación:** [POST : /insert-post-board'](../PostBoard/API/POST.md#métodos "Enlace de documentación del Endpoint /insert-post-board'")
    
- **PUT**

- **DELETE**


¿No entiendes qué quiere decir *Autenticación Administrador*? Revisa la documentación oficial: [Autenticación Administrador](../index.md "Enlace de documentación Autenticación-Administrador")