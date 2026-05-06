# DELETE
El método DELETE es utilizado cuando debemos enviar una entrada de información por medio de la URI. 

# OrganicUnit
Dentro de la funcionalidad de OrganicUnit, la función DELETE es utilizada para cumplir con los requerimientos que necesiten la eliminación de la información de algunos registros ya existentes.

Al igual que con la inserción, la **eliminación de un OrganicUnit** trae consigo la eliminación de registros en **3 tablas** de la Base de Datos:
- organic_units
- relation_units
- members

NOTA => A lo largo de toda esta página encontrará mensajes resaltados como enlaces, estos lo llevarán a diversas partes de la documentación para que pueda ampliar su entendimiento respecto al sistema. Adicionalmente, en la parte final encontrará todos los enlaces presentados a lo largo de esta página.

## Endpoints
- `/delete-organic-unit/{id}`
    - ***class:*** OrganicUnitController
    - ***method:*** destroy
    - ***purpose:*** Eliminar el registro existente de una "Unidad Orgánica" *(Grupo de Trabajo)* del sistema
    - ***@param:*** `string $id` Identificador único de la "Unidad Orgánica" *(Grupo de Trabajo)* a eliminar
    - ***@return:*** `\Illuminate\Http\JsonResponse` {string $message} - Respuesta del servidor
    - **HTTP::Response** *200 (OK)*
    

### Clases del endpoint
1. `Controller`
    - *`OrganicUnitController`*
        
        **Ubicación:** backend/app/Http/Controllers/Api/OrganicUnitController.php

        **Propósito:** La clase *OrganicUnitController* contiene toda la lógica necesaria para gestionar las solicitudes entrantes y proporcionar respuestas de parte del servidor. Permite consolidar la secuencia para que una *`Unidad Orgánica (Grupo de Trabajo)`* sea eliminada.

        **Estructura:**
        - **Clase Padre:** [Controller](../Request/BaseOrganicUnit.md "Enlace de documentación BaseOrganicUnit")
            - **Ubicación:** backend/app/Http/Controllers/Controller.php
        
        - **Métodos:**
            - **public function __construct ()** - Constructor de la clase, define la instancia de la clase [OrganicUnitService](../.md "Enlace de documentación OrganicUnitService")
                - @param `OrganicUnitService $organicUnitService`
                - @return `void`
            
            - [**public function index()**](../.md "Enlace de documentación ArrayRequest")

            - [**public function store(CreateOrganicUnitRequest $request)**](../.md "Enlace de documentación ArrayRequest")

            - [**public function show(string $id)**](../.md "Enlace de documentación ArrayRequest")

            - [**public function update(UpdateOrganicUnitRequest $request, string $id)**](../.md "Enlace de documentación ArrayRequest")

            - **public function destroy(string $id)** - Función especializada en gestionar la solicitud de eliminación de una **Unidad Orgánica**. Se encarga de capturar la información ingresada en la URI, delegar el trabajo pesado al [OrganicUnitService](../.md "Enlace de documentación OrganicUnitService") y devolver la respuesta de parte del servidor.

                - @param : `string $id` - Identificar único del **OrganicUnit** a eliminar
                - @return : `@return \Illuminate\Http\JsonResponse` - Respuesta del servidor. 
                    **Respuesta esperada => *string* $message**

2. `Service`
    - *`OrganicUnitService`*
        
        **Ubicación:** backend/app/Services/OrganicUnitService

        **Propósito:** La clase *OrganicUnitService* contiene toda la lógica necesaria para gestionar el trabajo pesado del CRUD en la funcionalidad **OrganicUnit**. Permite consolidar la secuencia para que una *`Unidad Orgánica (Grupo de Trabajo)`* sea eliminada.

        **Estructura:**
        - **Métodos:**
            - **public function __construct ()** - Constructor de la clase, define la instancia de la clase [OrganicUnitService](../.md "Enlace de documentación OrganicUnitService")
                - @param `OrganicUnitService $organicUnitService`
                - @return `void`
            
            - [**public function showOrganicUnit(?string $id = null)**](../.md "Enlace de documentación de la función showOrganicUnit")

            - [**public function storeOrganicUnit(array $organicUnitData, array $memberData)**](../.md "Enlace de documentación de la función showOrganicUnit")

            - [**public function updateOrganicUnit(array $organicUnitData, array $memberData, string $id)**](../.md "Enlace de documentación de la función showOrganicUnit")

            - **public function deleteOrganicUnit(string $id) : void** - Función especializada en gestionar la funcionalidad de eliminación de una **Unidad Orgánica**. Se encarga de interactuar con la Base de Datos y validar que todas las eliminaciones en las distintas tablas se realicen de manera concisa y férrea por media de las transacciones.

                El método elimina la información de la tabla principal `organic_units`, y adicionalmente los registros de las tablas `relation_units` & `members` relacionados con el id del **OrganicUnit**

                - @param : `string $id` - Identificar único del **OrganicUnit** a eliminar
                - @return : `void` - Elimina el OrganicUnit o lanza una excepción 
