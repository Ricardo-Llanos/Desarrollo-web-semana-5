# API
La APIRest contiene todos los endpoints necesarios para la ejecución primordial de las acciones relacionados a las "OrganicUnit" del sistema.

Entre estas acciones encontramos 3 tipos dependiendo del nivel de permisos que necesitaremos para acceder a ellos: Públicas, Autenticación Básica, Autenticación Administrador

## Tipos de Ruta
### Públicas
La funcionalidad de `OrganicUnit` no cuenta con rutas públicas

¿No entiendes qué quiere decir *Ruta Pública*? Revisa la documentación oficial: [Ruta Pública](../index.md "Enlace de documentación Ruta-Pública")

### Autenticación Básica
Entre las rutas que requieren una Autenticación Básica en la funcionalidad `Worker` encontramos los siguientes `Endpoints`:

- **GET**
    - `/organic-unit/{id}`
        - ***class:*** WorkerController
        - ***method:*** show
        - ***purpose:*** Retornar únicamente la información de un "trabajador" específico
        - ***@param:*** string $id
        - ***@return:*** \Illuminate\Http\JsonResponse {array $data}
        - **Documentación:** [GET : /worker/{id}]("Añadir-Enlace" "Enlace de documentación del Endpoint /worker/{id}")

¿No entiendes qué quiere decir *Autenticación Básica*? Revisa la documentación oficial: [Autenticación Básica](../index.md "Enlace de documentación Autenticación-Básica")


### Autenticación Administrador
Entre las rutas que requieren una Autenticación Administrador en la funcionalidad `Worker` encontramos los siguientes endpoints:

- **GET**
    - `/organic_unit/{id}`
        - ***class:*** OrganicUnitController
        - ***method:*** show
        - ***purpose:*** Retornar la información de una "Unidad Orgánica" *(Grupo de Trabajo)* específico del sistema.
        - ***@param:*** `string $id` Identificador único del "organic_unit" a retornar
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /organic_unit/{id}](Añadir-Enlace "Enlace de documentación del Endpoint /worker/{id}")

    - `/organic_units`
        - ***class:*** OrganicUnitController
        - ***method:*** index
        - ***purpose:*** Retornar la información de todas los "Unidades Orgánicas" *(Grupos de Trabajo)* del sistema.
        - ***@param:*** 
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /organic_units](Añadir-Enlace "Enlace de documentación del Endpoint /organic_units")

- **POST**
    - `/insert-organic-unit`
        - ***class:*** OrganicUnitController
        - ***method:*** store
        - ***purpose:*** Registrar una nueva "Unidad Orgánica" *(Grupo de Trabajo)* dentro del sistema
        - ***@param:*** `\App\Http\Requests\OrganicUnit\CreateOrganicUnitRequest` $request - Información de registro de la Unidad Orgánica
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
        - **HTTP::Response** *201 (CREATED)*
        - **Documentación:** [POST : /insert-organic-unit](API/POST.md "Enlace de documentación del Endpoint /insert-organic-unit")

- **PUT**
    - `/update-organic-unit/{id}`
        - ***class:*** OrganicUnitController
        - ***method:*** update
        - ***purpose:*** Actualizar la información existente de una "Unidad Orgánica" del sistema.
        - ***@param1:*** `\App\Http\Requests\OrganicUnit\UpdateOrganicUnitRequest $request` $request - Información de actualización de la "Unidad Orgánica" *(Grupo de Trabajo)*.
        - ***@param2:*** `string $id` -Identificador único de la "Unidad Orgánica" a actualizar.
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data}
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /update-organic-unit/{id}]("Añadir-Enlace" "Enlace de documentación del Endpoint /update-organic-unit/{id}")
    
- **DELETE**
    - `/delete-organic-unit/{id}`
        - ***class:*** OrganicUnitController
        - ***method:*** destroy
        - ***purpose:*** Eliminar el registro existente de una "Unidad Orgánica" *(Grupo de Trabajo)* del sistema.
        - ***@param:*** `string $id` Identificador único de la "Unidad Orgánica" a eliminar
        - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta del servidor
        - **HTTP::Response** *200 (OK)*
        - **Documentación:** [GET : /delete-organic-unit/{id}]("Añadir-Enlace" "Enlace de documentación del Endpoint /delete-organic-unit/{id}")

¿No entiendes qué quiere decir *Autenticación Administrador*? Revisa la documentación oficial: [Autenticación Administrador](../index.md "Enlace de documentación Autenticación-Administrador")