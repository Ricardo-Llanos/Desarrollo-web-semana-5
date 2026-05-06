# OrganicUnit
Dentro de la funcionalidad de OrganicUnit, la función POST es utilizada para cumplir con los requerimientos que necesiten de un tratamiento especial y personalizada de la lógica de ingreso de datos. 

Esto debido a que la **inserción de un OrganicUnit** trae consigo el **uso de 3 tablas** de la Base de Datos:
- organic_units
- relation_units
- members

NOTA => A lo largo de toda esta página encontrará mensajes resaltados como enlaces, estos lo llevarán a diversas partes de la documentación para que pueda ampliar su entendimiento respecto al sistema. Adicionalmente, en la parte final encontrará todos los enlaces presentados a lo largo de esta página.

## Endpoints
- `/insert-organic-unit`
    - ***class:*** OrganicUnitController
    - ***method:*** store
    - ***purpose:*** Registrar una nueva "Unidad Orgánica" *(Grupo de Trabajo)* dentro del sistema
    - ***@param:*** `\App\Http\Requests\OrganicUnit\CreateOrganicUnitRequest` $request - Información de registro de la Unidad Orgánica
    - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
    - **HTTP::Response** *201 (CREATED)*


### Clases del endpoint
1. `Request`
    - *`CreateOrganicUnitRequest`*
        
        **Ubicación:** backend/app/Http/Request/OrganicUnit/CreateOrganicUnitRequest

        **Propósito:** La clase *CreateOrganicUnitRequest* contiene toda la información y validaciones de datos necesarios para que una *`Unidad Orgánica (Grupo de Trabajo)`* sea creada.

        **Estructura:**
        - **Clase Padre:** [BaseOrganicUnit](../Request/BaseOrganicUnit.md "Enlace de documentación BaseOrganicUnit")
            - **Ubicación:** backend/app/Http/Request/OrganicUnit/BaseOrganicUnit
        
        - **Métodos:**
            - **public function __construct ()** - Constructor de la clase, define la instancia de la clase [ArrayRequest](../.md "Enlace de documentación ArrayRequest")
                - @param
                - @return
            - **public function authorize ()** - Función de autorización base para poder empezar a validar el request: **Estado = true**
                - @param
                - @return
            - **public function rules ()** - Define todas las reglas y campos provenientes de la *clase padre*.
                - @param
                - @return
            - **protected function getUniqueRules ()**- Define todas las reglas y campos especializados que se esperan para **Crear una Unidad Orgánica**. Provienen directamente de esta *clase hija*
                - @param
                - @return
            - **protected function getUniqueMessages ()** - Define todos los mensajes personalizados y especializados de las reglas creadas directamente en la *clase hija* 
                - @param
                - @return
            - **public function messages ()** - Define todos los mensajes personalizados y especializados de las reglas creadas en la *clase padre*
                - @param
                - @return
        
        **Campos (Body)**
        
        Los datos para crear un OrganicUnit se encuentran anidados, debido a que se requiere de la utilización de 3 tablas de DB distintas para su inserción.

        <table>
            <thead>
                <!-- Headers -->
                <tr>
                    <th>Campo</th>
                    <th>Reglas</th>
                    <th>Explicación</th>
                    <th>Fuente</th>
                </tr>
            </thead>
            <tbody>
                <!-- Semi-Primera Fila -->
                <tr>
                    <td>organic_unit.</td>
                    <td>['required', 'array', 'min:1']</td>
                    <td>Arreglo, debe contener 1 registro</td>
                    <td>Clase Hija</td>
                </tr>
                    <!-- Primera Fila -->
                <tr>
                    <td>organic_unit.name</td>
                    <td>['required', 'string', 'max:100', 'regex:/^[\pL\s]+$/u'], [new CaseInsensitiveUnique('organic_units', 'name')]</td>
                    <td>Solo letras y espacios. Ser único en la tabla</td>
                    <td>Clase Padre e hija</td>
                </tr>
                    <!-- Segunda Fila -->
                <tr>
                    <td>organic_unit.acronyms</td>
                    <td>['required', 'string', 'max:5', 'regex:/^[\pL\s]+$/u'], [new CaseInsensitiveUnique('organic_units', 'acronyms')]</td>
                    <td>Solo letras y espacios. Ser único en la tabla</td>
                    <td>Clase Padre e hija</td>
                </tr>
                    <!-- Tercera Fila -->
                <tr>
                    <td>organic_unit.description</td>
                    <td>['nullable', 'string']</td>
                    <td>Puede ser nulo (Se aceptan todos los caractéres)</td>
                    <td>Clase Padre</td>
                </tr>
                    <!-- Cuarta Fila -->
                <tr>
                    <td>organic_unit.rank_id</td>
                    <td>['required', 'min:1', 'regex:/^[\d]+$/'], ['exists:ranks,id']</td>
                    <td>Solo números</td>
                    <td>Clase Padre e Hija</td>
                </tr>
                    <!-- Quinta Fila -->
                <tr>
                    <td>organic_unit.parent_unit_id</td>
                    <td>['required', 'min:1', 'regex:/^[\d]+$/'], ['exists:organic_units,id']</td>
                    <td>Solo números. Existir en la tabla</td>
                    <td>Clase Padre e Hija</td>
                </tr>
                    <!-- Semi-Sexta Fila -->
                <tr>
                    <td>member.*.</td>
                    <td>['required', 'array', 'min:1']</td>
                    <td>Arreglo, debe contener 1 o más registros</td>
                    <td>Clase Hija</td>
                </tr>
                    <!-- Sexta Fila -->
                <tr>
                    <td>member.user_id</td>
                    <td>['required', 'min:1', 'regex:/^[\d]+$/'], ['exists:users,id']</td>
                    <td>Solo números. Ser único en la tabla</td>
                    <td>Clase Padre e Hija</td>
                </tr>
                    <!-- Séptima Fila -->
                <tr>
                    <td>member.rol_id</td>
                    <td>['required', 'min:1', 'regex:/^[\d]+$/'], ['exists:roles,id']</td>
                    <td>Solo números. Ser único en la tabla</td>
                    <td>Clase Padre e Hija</td>
                </tr>
            </tbody>
        </table>
        
        **Ejemplo de inserción**
        ```        
        {
            "organic_unit": {
                "name" : "UNIDAD DE PRUEBA",
                "acronyms": "UDP",
                "rank_id": 3,
                "parent_unit_id": 18
            },
            "member": [
                {
                    "user_id": 10,
                    "rol_id": 2
                },

                {
                    "user_id": 12,
                    "rol_id" : 2
                },

                {
                    "user_id": 12,
                    "rol_id" : 2
                }
            ]
        }
        ```


Actividades faltantes:

**Mostrar como se relaciona con las otras 3 tablas.
**Mostrar còmo cambiar los datos de la clase Base


## Información Adicional

- ¿No entiendes cómo funciona la clase *BaseOrganicUnit*? Revisa la documentación oficial: [BaseOrganicUnit](../Request/BaseOrganicUnit.md "Enlace de documentación BaseOrganicUnit")

- ¿No entiendes cómo funciona la clase *ArrayRequest*? Revisa la documentación oficial: [ArrayRequest](../Request/ArrayRequest.md "Enlace de documentación ArrayRequest")