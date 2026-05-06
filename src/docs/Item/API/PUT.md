# PUT
El método PUT es utilizado cuando debemos actualizar un recurso existente. A diferencia de POST, PUT se utiliza para operaciones de actualización donde se envía la información completa del recurso a modificar.

# Item
Dentro de la funcionalidad de Item, la función PUT es utilizada para actualizar la información existente de un ítem y manejar sus archivos asociados.

Esto debido a que la **actualización de un Item** puede traer consigo el **uso de 2 tablas** de la Base de Datos:
- items
- file_items

NOTA => A lo largo de toda esta página encontrará mensajes resaltados como enlaces, estos lo llevarán a diversas partes de la documentación para que pueda ampliar su entendimiento respecto al sistema. Adicionalmente, en la parte final encontrará todos los enlaces presentados a lo largo de esta página.

## Endpoints
- `/update-item/{id}`
    - ***class:*** ItemController
    - ***method:*** update
    - ***purpose:*** Actualizar la información existente de un "ítem" del sistema y sus archivos asociados
    - ***@param1:*** `\App\Http\Requests\Item\UpdateItemRequest` $request - Información de actualización del ítem
    - ***@param2:*** `string $id` - Identificador único del ítem a actualizar
    - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
    - **HTTP::Response** *200 (OK)*

### Clases del endpoint
1. `Request`
    - *`UpdateItemRequest`*
        
        **Ubicación:** backend/app/Http/Requests/Item/UpdateItemRequest.php

        **Propósito:** La clase *UpdateItemRequest* contiene toda la información y validaciones de datos necesarios para que un *`Ítem del Sistema`* sea actualizado.

        **Estructura:**
        - **Clase Padre:** `FormRequest`
        
        - **Métodos:**
            - **public function authorize ()** - Función de autorización base para poder empezar a validar el request: **Estado = true**
            - **protected function prepareForValidation ()** - Convierte automáticamente name y acronym a mayúsculas
            - **public function rules ()** - Define todas las reglas de validación para actualizar un ítem
            - **public function messages ()** - Define todos los mensajes personalizados de validación
            - **protected function failedValidation ()** - Maneja los errores de validación con respuesta JSON personalizada
        
        **Campos (Body)**
        
        Los datos para actualizar un Item pueden incluir archivos asociados (icono y documentación). Todos los campos son opcionales (sometimes).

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
                    <td>['sometimes', 'required', 'string', 'max:100', 'unique:items,name,{id}', 'regex:/^[A-ZÁÉÍÓÚÑ\s]+$/']</td>
                    <td>Nombre del ítem. Solo letras mayúsculas y espacios. Debe ser único (ignorando el ítem actual)</td>
                    <td>string</td>
                </tr>
                <!-- Segunda Fila -->
                <tr>
                    <td>acronym</td>
                    <td>['sometimes', 'required', 'string', 'max:10', 'unique:items,acronym,{id}', 'regex:/^[A-Z]+$/']</td>
                    <td>Siglas del ítem. Solo letras mayúsculas sin espacios. Debe ser único (ignorando el ítem actual)</td>
                    <td>string</td>
                </tr>
                <!-- Tercera Fila -->
                <tr>
                    <td>section_id</td>
                    <td>['sometimes', 'required', 'exists:sections,id']</td>
                    <td>ID de la sección a la que pertenece</td>
                    <td>integer</td>
                </tr>
                <!-- Cuarta Fila -->
                <tr>
                    <td>url</td>
                    <td>['sometimes', 'url', 'max:500']</td>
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
                    <td>['sometimes', 'image', 'mimes:png,jpg,jpeg,svg,webp', 'max:5120']</td>
                    <td>Archivo de imagen para el ícono del ítem (opcional). Dimensiones: mínimo 50x50px, recomendado máximo 200x200px. Reemplaza el ícono anterior si existe</td>
                    <td>file</td>
                </tr>
                <!-- Séptima Fila -->
                <tr>
                    <td>documentation</td>
                    <td>['nullable', 'file', 'mimes:pdf', 'max:20480']</td>
                    <td>Archivo PDF de documentación del ítem (opcional). Reemplaza la documentación anterior si existe</td>
                    <td>file</td>
                </tr>
            </tbody>
        </table>
        
        **Ejemplo de actualización**
        ```json
        {
            "name": "ENLACES DE INTERÉS ACTUALIZADO",
            "description": "Descripción actualizada del ítem"
        }
        ```

        **Ejemplo con archivos (FormData)**
        ```
        name: "ENLACES DE INTERÉS ACTUALIZADO"
        description: "Descripción actualizada del ítem"
        icon: [nuevo archivo de imagen]
        documentation: [nuevo archivo PDF]
        ```

2. `Service`
    - *`ItemService`*
        
        **Ubicación:** backend/app/Services/ItemService.php

        **Propósito:** La clase *ItemService* contiene toda la lógica de negocio para la actualización de ítems y manejo de archivos.

        **Dependencias:**
            - **IconService** - Servicio especializado para el procesamiento de iconos

        **Métodos:**
            - **public function updateItem(UpdateItemRequest $request, string $id): Item** - Actualiza un ítem existente y maneja sus archivos asociados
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
            - **public function update(UpdateItemRequest $request, string $id)** - Procesa la actualización de un ítem existente

## Respuesta de Ejemplo

### Éxito (200 OK)
```json
{
    "message": "Ítem actualizado correctamente.",
    "item": {
        "id": 1,
        "name": "ENLACES DE INTERÉS ACTUALIZADO",
        "acronym": "EI",
        "section_id": 1,
        "description": "Descripción actualizada del ítem",
        "created_at": "2025-01-07T22:15:00.000000Z",
        "updated_at": "2025-01-07T22:20:00.000000Z",
        "section": {
            "id": 1,
            "name": "RECURSOS HUMANOS",
            "created_at": "2025-01-07T22:15:00.000000Z",
            "updated_at": "2025-01-07T22:15:00.000000Z"
        },
        "files": [
            {
                "id": 2,
                "item_id": 1,
                "file_path": "item_files/1/icons/new_icon.png",
                "file_name": "new_icon.png",
                "file_extension": "png",
                "file_type": "icon",
                "created_at": "2025-01-07T22:20:00.000000Z",
                "updated_at": "2025-01-07T22:20:00.000000Z"
            }
        ]
    }
}
```

### Error de Validación (422 Unprocessable Entity)
```json
{
    "message": "Error de validación.",
    "errors": {
        "name": [
            "Ya existe un ítem con este nombre."
        ],
        "acronym": [
            "Ya existe un ítem con estas siglas."
        ]
    }
}
```

### Error 404 - Ítem No Encontrado
```json
{
    "message": "El ítem no existe o ya fue eliminado."
}
```

### Error Interno (500 Internal Server Error)
```json
{
    "message": "Error al actualizar el ítem.",
    "error": "Mensaje de error detallado (solo en desarrollo)"
}
```

## Lógica de Negocio

1. **Validación de Datos**: Se validan todos los campos según las reglas definidas en UpdateItemRequest
2. **Búsqueda del Ítem**: Se busca el ítem por ID, si no existe se retorna error 404
3. **Procesamiento de Iconos**: Si se proporciona un nuevo icono:
   - Se elimina el icono anterior del sistema de archivos
   - Se procesa mediante IconService con validaciones de dimensiones
   - Se almacena el nuevo icono en el sistema de archivos
4. **Actualización de Campos**: Se actualizan solo los campos proporcionados en la petición
5. **Manejo de Documentación**: Si se proporciona nueva documentación, se elimina la anterior y se almacena la nueva
6. **Transacciones**: Todo el proceso se ejecuta dentro de una transacción de base de datos para garantizar consistencia
7. **Respuesta**: Se retorna el ítem actualizado con todas sus relaciones cargadas

## Comportamiento de Archivos

- **Icono**: Si se envía un nuevo icono, se elimina automáticamente el icono anterior del sistema de archivos y de la base de datos
- **Documentación**: Si se envía nueva documentación, se elimina automáticamente la documentación anterior del sistema de archivos y de la base de datos
- **Archivos No Enviados**: Si no se envían archivos, los existentes se mantienen sin cambios

## Información Adicional

- ¿No entiendes cómo funciona la clase *UpdateItemRequest*? Revisa la documentación oficial: [UpdateItemRequest](../Request/UpdateItemRequest.md "Enlace de documentación UpdateItemRequest")
- ¿No entiendes cómo funciona la clase *ItemService*? Revisa la documentación oficial: [ItemService](../Service/ItemService.md "Enlace de documentación ItemService")

