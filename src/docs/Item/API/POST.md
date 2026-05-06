# POST
El método POST es utilizado cuando debemos enviar una solicitud HTTP que contiene un cuerpo. Si bien PUT o PATCH también pueden incluirlo, POST tiene mayores alcances a diferencia de estos 2. Como ser el único método que permite subir archivos o tener información en arrays anidados.

# Item
Dentro de la funcionalidad de Item, la función POST es utilizada para cumplir con los requerimientos que necesiten de un tratamiento especial y personalizada de la lógica de ingreso de datos. 

Esto debido a que la **inserción de un Item** trae consigo el **uso de 2 tablas** de la Base de Datos:
- items
- file_items

NOTA => A lo largo de toda esta página encontrará mensajes resaltados como enlaces, estos lo llevarán a diversas partes de la documentación para que pueda ampliar su entendimiento respecto al sistema. Adicionalmente, en la parte final encontrará todos los enlaces presentados a lo largo de esta página.

## Endpoints
- `/insert-item`
    - ***class:*** ItemController
    - ***method:*** store
    - ***purpose:*** Registrar un nuevo "ítem" dentro del sistema con sus archivos asociados
    - ***@param:*** `\App\Http\Requests\Item\ItemRequest` $request - Información de registro del ítem
    - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
    - **HTTP::Response** *201 (CREATED)*

### Clases del endpoint
1. `Request`
    - *`ItemRequest`*
        
        **Ubicación:** backend/app/Http/Requests/Item/ItemRequest.php

        **Propósito:** La clase *ItemRequest* contiene toda la información y validaciones de datos necesarios para que un *`Ítem del Sistema`* sea creado.

        **Estructura:**
        - **Clase Padre:** `FormRequest`
        
        - **Métodos:**
            - **public function authorize ()** - Función de autorización base para poder empezar a validar el request: **Estado = true**
            - **protected function prepareForValidation ()** - Convierte automáticamente name y acronym a mayúsculas
            - **public function rules ()** - Define todas las reglas de validación para crear un ítem
            - **public function messages ()** - Define todos los mensajes personalizados de validación
            - **protected function failedValidation ()** - Maneja los errores de validación con respuesta JSON personalizada
        
        **Campos (Body)**
        
        Los datos para crear un Item pueden incluir archivos asociados (icono y documentación).

        <table>
            <thead>
                <!-- Headers -->
                <tr>
                    <th>Campo</th>
                    <th>Reglas</th>
                    <th>Explicación</th>
                    <th>Tipo</th>
                </tr>
            </thead>
            <tbody>
                <!-- Primera Fila -->
                <tr>
                    <td>name</td>
                    <td>['required', 'string', 'max:100', 'unique:items,name', 'regex:/^[A-ZÁÉÍÓÚÑ\s]+$/']</td>
                    <td>Nombre del ítem. Solo letras mayúsculas y espacios. Debe ser único</td>
                    <td>string</td>
                </tr>
                <!-- Segunda Fila -->
                <tr>
                    <td>acronym</td>
                    <td>['required', 'string', 'max:10', 'unique:items,acronym', 'regex:/^[A-Z]+$/']</td>
                    <td>Siglas del ítem. Solo letras mayúsculas sin espacios. Debe ser único</td>
                    <td>string</td>
                </tr>
                <!-- Tercera Fila -->
                <tr>
                    <td>section_id</td>
                    <td>['sometimes', 'required', 'exists:sections,id']</td>
                    <td>ID de la sección a la que pertenece. Si no se envía, se asigna "ENLACES DE INTERÉS"</td>
                    <td>integer</td>
                </tr>
                <!-- Cuarta Fila -->
                <tr>
                    <td>url</td>
                    <td>['required', 'url', 'max:500']</td>
                    <td>URL del enlace asociado al ítem</td>
                    <td>string</td>
                </tr>
                <!-- Quinta Fila -->
                <tr>
                    <td>description</td>
                    <td>['nullable', 'string', 'max:1000']</td>
                    <td>Descripción del ítem (opcional)</td>
                    <td>string</td>
                </tr>
                <!-- Sexta Fila -->
                <tr>
                    <td>icon</td>
                    <td>['nullable', 'image', 'mimes:png,jpg,jpeg,svg,webp', 'max:5120']</td>
                    <td>Archivo de imagen para el ícono del ítem (opcional). Dimensiones: mínimo 50x50px, recomendado máximo 200x200px</td>
                    <td>file</td>
                </tr>
                <!-- Séptima Fila -->
                <tr>
                    <td>documentation</td>
                    <td>['nullable', 'file', 'mimes:pdf', 'max:20480']</td>
                    <td>Archivo PDF de documentación del ítem (opcional)</td>
                    <td>file</td>
                </tr>
            </tbody>
        </table>
        
        **Ejemplo de inserción**
        ```json
        {
            "name": "ENLACES DE INTERÉS",
            "acronym": "EI",
            "section_id": 1,
            "description": "Enlaces importantes para el personal municipal"
        }
        ```

        **Ejemplo con archivos (FormData)**
        ```json
        {
            "name": "ENLACES DE INTERÉS",
            "acronym": "EI",
            "section_id": 1,
            "description": "Enlaces importantes para el personal municipal",
            "icon": [archivo de imagen],
            "documentation": [archivo PDF]
        }
        ```

2. `Service`
    - *`ItemService`*
        
        **Ubicación:** backend/app/Services/ItemService.php

        **Propósito:** La clase *ItemService* contiene toda la lógica de negocio para la creación de ítems y manejo de archivos.

        **Dependencias:**
            - **IconService** - Servicio especializado para el procesamiento de iconos

        **Métodos:**
            - **public function createItem(CreateItemRequest $request): Item** - Crea un nuevo ítem y maneja sus archivos asociados
            - **private function processIconFile($request, string $fieldName, string $folder, int $itemId): ?string** - Procesa archivos de icono con validaciones

    - *`IconService`*
        
        **Ubicación:** backend/app/Services/IconService.php

        **Propósito:** La clase *IconService* se encarga del procesamiento y validación de archivos de iconos.

        **Características:**
            - Validación de dimensiones (mínimo 50x50px, advertencia si excede 200x200px)
            - Soporte para formatos: PNG, JPG, JPEG, GIF, WebP, SVG
            - Límite de tamaño: 2MB máximo
            - Sin dependencias externas (no requiere GD ni Imagick)

        **Métodos:**
            - **public function processIcon(UploadedFile $file, string $storagePath): string** - Procesa y valida un icono
            - **public function validateImageFile(UploadedFile $file): bool** - Valida que el archivo sea una imagen válida
            - **public function getImageInfo(UploadedFile $file): array** - Obtiene información de la imagen

3. `Controller`
    - *`ItemController`*
        
        **Ubicación:** backend/app/Http/Controllers/Api/ItemController.php

        **Propósito:** La clase *ItemController* maneja las peticiones HTTP para la funcionalidad de ítems.

        **Métodos:**
            - **public function store(ItemRequest $request)** - Procesa la creación de un nuevo ítem

## Respuesta de Ejemplo

### Éxito (201 Created)
```json
{
    "id": 1,
    "name": "ENLACES DE INTERÉS",
    "acronym": "EI",
    "section_id": 1,
    "description": "Enlaces importantes para el personal municipal",
    "created_at": "2025-01-07T22:15:00.000000Z",
    "updated_at": "2025-01-07T22:15:00.000000Z",
    "section": {
        "id": 1,
        "name": "RECURSOS HUMANOS",
        "created_at": "2025-01-07T22:15:00.000000Z",
        "updated_at": "2025-01-07T22:15:00.000000Z"
    },
    "files": [
        {
            "id": 1,
            "item_id": 1,
            "file_path": "item_files/1/icons/icon.png",
            "file_name": "icon.png",
            "file_extension": "png",
            "file_type": "icon",
            "created_at": "2025-01-07T22:15:00.000000Z",
            "updated_at": "2025-01-07T22:15:00.000000Z"
        }
    ]
}
```

### Error de Validación (422 Unprocessable Entity)
```json
{
    "message": "Error de validación.",
    "errors": {
        "name": [
            "El nombre del ítem es obligatorio."
        ],
        "acronym": [
            "Las siglas del ítem son obligatorias."
        ]
    }
}
```

### Error Interno (500 Internal Server Error)
```json
{
    "message": "Error al crear el ítem.",
    "error": "Mensaje de error detallado (solo en desarrollo)"
}
```

## Lógica de Negocio

1. **Validación de Datos**: Se validan todos los campos según las reglas definidas en CreateItemRequest
2. **Procesamiento de Iconos**: Si se proporciona un icono, se procesa mediante IconService:
   - Validación de dimensiones (mínimo 50x50px)
   - Advertencia si excede 200x200px
   - Validación de formato y tamaño (máximo 2MB)
   - Almacenamiento en el sistema de archivos
3. **Creación del Ítem**: Se crea el registro en la tabla items con todos los campos
4. **Manejo de Documentación**: Si se proporciona documentación PDF, se almacena en el sistema de archivos
5. **Transacciones**: Todo el proceso se ejecuta dentro de una transacción de base de datos para garantizar consistencia

## Información Adicional

- ¿No entiendes cómo funciona la clase *ItemRequest*? Revisa la documentación oficial: [ItemRequest](../Request/ItemRequest.md "Enlace de documentación ItemRequest")
- ¿No entiendes cómo funciona la clase *ItemService*? Revisa la documentación oficial: [ItemService](../Service/ItemService.md "Enlace de documentación ItemService")

