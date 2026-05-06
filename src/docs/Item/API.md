# API
La APIRest contiene todos los endpoints necesarios para la ejecución primordial de las acciones relacionados a los "Items" del sistema.

Entre estas acciones encontramos 2 tipos dependiendo del nivel de permisos que necesitaremos para acceder a ellos: Autenticación Básica, Autenticación Administrador

## Tipos de Ruta
### Públicas
La funcionalidad de `Item` no cuenta con rutas públicas

¿No entiendes qué quiere decir *Ruta Pública*? Revisa la documentación oficial: [Ruta Pública](../index.md "Enlace de documentación Ruta-Pública")

### Autenticación Básica
Entre las rutas que requieren una Autenticación Básica en la funcionalidad `Item` encontramos los siguientes `Endpoints`:

- **GET**
    - `/items`
        - ***class:*** ItemController
        - ***method:*** index
        - ***purpose:*** Retornar la información de todos los "ítems" del sistema con sus relaciones cargadas
        - ***@param:*** 
        - ***@return:*** \Illuminate\Http\JsonResponse {array $data}
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /items](API/GET.md "Enlace de documentación del Endpoint /items")

    - `/items/{item}`
        - ***class:*** ItemController
        - ***method:*** show
        - ***purpose:*** Retornar la información de un "ítem" específico del sistema con sus relaciones cargadas
        - ***@param:*** `Item $item` - Modelo del ítem obtenido por Route Model Binding
        - ***@return:*** \Illuminate\Http\JsonResponse {array $data}
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /items/{item}](API/GET.md "Enlace de documentación del Endpoint /items/{item}")

    - `/items/search`
        - ***class:*** ItemController
        - ***method:*** search
        - ***purpose:*** Buscar ítems por nombre o acrónimo
        - ***@param:*** `ItemSearchRequest $request` - Parámetros de búsqueda
        - ***@return:*** \Illuminate\Http\JsonResponse {array $data}
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /items/search](API/GET.md "Enlace de documentación del Endpoint /items/search")

¿No entiendes qué quiere decir *Autenticación Básica*? Revisa la documentación oficial: [Autenticación Básica](../index.md "Enlace de documentación Autenticación-Básica")

### Autenticación Administrador
Entre las rutas que requieren una Autenticación Administrador en la funcionalidad `Item` encontramos los siguientes endpoints:

- **GET**
    - `/item/{id}`
        - ***class:*** ItemController
        - ***method:*** show
        - ***purpose:*** Retornar la información de un "ítem" específico del sistema (versión administrador)
        - ***@param:*** `string $id` - Identificador único del ítem a retornar
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /item/{id}](API/GET.md "Enlace de documentación del Endpoint /item/{id}")

- **POST**
    - `/insert-item`
        - ***class:*** ItemController
        - ***method:*** store
        - ***purpose:*** Registrar un nuevo "ítem" dentro del sistema con sus archivos asociados
        - ***@param:*** `\App\Http\Requests\Item\ItemRequest` $request - Información de registro del ítem
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
        - **HTTP::Response** *201 (CREATED)*
        - **Documentación:** [POST : /insert-item](API/POST.md "Enlace de documentación del Endpoint /insert-item")

- **PUT**
    - `/update-item/{id}`
        - ***class:*** ItemController
        - ***method:*** update
        - ***purpose:*** Actualizar la información existente de un "ítem" del sistema y sus archivos asociados
        - ***@param1:*** `\App\Http\Requests\Item\UpdateItemRequest $request` - Información de actualización del ítem
        - ***@param2:*** `string $id` - Identificador único del ítem a actualizar
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data}
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [PUT : /update-item/{id}](API/PUT.md "Enlace de documentación del Endpoint /update-item/{id}")
    
- **DELETE**
    - `/delete-item/{id}`
        - ***class:*** ItemController
        - ***method:*** destroy
        - ***purpose:*** Eliminar el registro existente de un "ítem" del sistema y todos sus archivos asociados
        - ***@param:*** `string $id` - Identificador único del ítem a eliminar
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta del servidor
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [DELETE : /delete-item/{id}](API/DELETE.md "Enlace de documentación del Endpoint /delete-item/{id}")

¿No entiendes qué quiere decir *Autenticación Administrador*? Revisa la documentación oficial: [Autenticación Administrador](../index.md "Enlace de documentación Autenticación-Administrador")

