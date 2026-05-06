# DELETE
El método DELETE es utilizado cuando debemos eliminar un recurso existente del sistema. Este método no requiere de un cuerpo en la petición, solo necesita el identificador del recurso a eliminar.

# Item
Dentro de la funcionalidad de Item, la función DELETE es utilizada para eliminar completamente un ítem del sistema junto con todos sus archivos asociados.

Esto debido a que la **eliminación de un Item** trae consigo el **uso de 2 tablas** de la Base de Datos:
- items
- file_items

NOTA => A lo largo de toda esta página encontrará mensajes resaltados como enlaces, estos lo llevarán a diversas partes de la documentación para que pueda ampliar su entendimiento respecto al sistema. Adicionalmente, en la parte final encontrará todos los enlaces presentados a lo largo de esta página.

## Endpoints
- `/delete-item/{id}`
    - ***class:*** ItemController
    - ***method:*** destroy
    - ***purpose:*** Eliminar el registro existente de un "ítem" del sistema y todos sus archivos asociados
    - ***@param:*** `string $id` - Identificador único del ítem a eliminar
    - ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta del servidor
    - **HTTP::Response** *200 (OK)*

### Clases del endpoint
1. `Controller`
    - *`ItemController`*
        
        **Ubicación:** backend/app/Http/Controllers/Api/ItemController.php

        **Propósito:** La clase *ItemController* maneja las peticiones HTTP para la funcionalidad de ítems.

        **Métodos:**
            - **public function destroy(string $id)** - Procesa la eliminación de un ítem existente

2. `Service`
    - *`ItemService`*
        
        **Ubicación:** backend/app/Services/ItemService.php

        **Propósito:** La clase *ItemService* contiene toda la lógica de negocio para la eliminación de ítems y manejo de archivos.

        **Métodos:**
            - **public function deleteItem(Item $item): bool** - Elimina un ítem y todos sus archivos asociados del almacenamiento

## Parámetros de la Petición

### Path Parameters

| Parámetro | Tipo | Requerido | Descripción | Ejemplo |
|-----------|------|-----------|-------------|---------|
| `id` | string | Sí | Identificador único del ítem a eliminar | `/delete-item/1` |

## Respuesta de Ejemplo

### Éxito (200 OK)
```json
{
    "message": "Ítem eliminado correctamente."
}
```

### Error 404 - Ítem No Encontrado
```json
{
    "message": "El ítem no existe o ya fue eliminado."
}
```

### Error 400 - No Se Pudo Eliminar
```json
{
    "message": "No se pudo eliminar el ítem. Verifique dependencias o intente nuevamente."
}
```

### Error Interno (500 Internal Server Error)
```json
{
    "message": "Ocurrió un error inesperado. Inténtelo nuevamente en unos minutos."
}
```

## Lógica de Negocio

1. **Búsqueda del Ítem**: Se busca el ítem por ID en la base de datos
2. **Verificación de Existencia**: Si el ítem no existe, se retorna error 404
3. **Eliminación de Archivos**: Se cargan todos los archivos asociados al ítem
4. **Eliminación Física**: Se eliminan todos los archivos físicos del sistema de archivos
5. **Eliminación de Registros**: Se eliminan todos los registros de archivos de la tabla file_items
6. **Eliminación del Ítem**: Se elimina el registro del ítem de la tabla items
7. **Transacciones**: Todo el proceso se ejecuta dentro de una transacción de base de datos para garantizar consistencia
8. **Manejo de Errores**: Si ocurre cualquier error durante el proceso, se revierte toda la transacción

## Proceso de Eliminación Detallado

### 1. Verificación de Existencia
```php
$item = Item::find($id);
if (!$item) {
    return response()->json([
        'message' => 'El ítem no existe o ya fue eliminado.'
    ], 404);
}
```

### 2. Eliminación de Archivos Físicos
```php
// Cargar los archivos
$item->load('files');

// Eliminar los archivos físicos
foreach ($item->files as $file) {
    Storage::disk('public')->delete($file->path);
}
```

### 3. Eliminación de Registros de Base de Datos
```php
// Eliminar registros relacionados
$item->files()->delete();

// Eliminar el ítem
$item->delete();
```

## Consideraciones Importantes

### Integridad Referencial
- La eliminación de un ítem elimina automáticamente todos sus archivos asociados debido a la restricción `onDelete('cascade')` en la migración
- No se pueden eliminar ítems que tengan dependencias activas en otras tablas

### Archivos Físicos
- Todos los archivos físicos (iconos y documentación) se eliminan del sistema de archivos
- La eliminación es permanente y no se puede deshacer

### Transacciones
- Todo el proceso se ejecuta dentro de una transacción de base de datos
- Si ocurre cualquier error, se revierte toda la operación
- Esto garantiza que no queden archivos huérfanos o registros inconsistentes

### Logging de Errores
- Los errores se registran en el log del sistema para facilitar el debugging
- En producción, los mensajes de error detallados no se muestran al usuario

## Casos de Uso

### Eliminación Exitosa
```bash
DELETE /delete-item/1
```
**Respuesta:**
```json
{
    "message": "Ítem eliminado correctamente."
}
```

### Ítem No Encontrado
```bash
DELETE /delete-item/999
```
**Respuesta:**
```json
{
    "message": "El ítem no existe o ya fue eliminado."
}
```

### Error Durante la Eliminación
```bash
DELETE /delete-item/1
```
**Respuesta (si hay error):**
```json
{
    "message": "No se pudo eliminar el ítem. Verifique dependencias o intente nuevamente."
}
```

## Información Adicional

- ¿No entiendes cómo funciona la clase *ItemService*? Revisa la documentación oficial: [ItemService](../Service/ItemService.md "Enlace de documentación ItemService")
- ¿No entiendes cómo funciona la clase *ItemController*? Revisa la documentación oficial: [ItemController](../Controller/ItemController.md "Enlace de documentación ItemController")

