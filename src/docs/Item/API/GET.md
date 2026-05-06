# APIRest - GET

La API Rest dedicada a la funcionalidad de `Item` cuenta con una serie de métodos | endpoints los cuales requieren de una solicitud de tipo GET.

En Laravel podemos definir este tipo de rutas mediante la siguiente línea de código: `Route::get(...)`

## Métodos

La funcionalidad `Item` cuenta con la siguiente serie de endpoints de tipo **GET**:

### Autenticación Básica

- `/items`

  - **_class:_** ItemController
  - **_method:_** index
  - **_purpose:_** Retornar la información de todos los "ítems" del sistema con sus relaciones cargadas
  - **_@param:_** 
  - **_@return:_** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
  - **HTTP::Response** *200 (OK)*
  - **Estructura de Clases:** Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
    - `ItemController` {func: index()}
    - `Item` {Model con relaciones: section, files}
    - `ItemResource` {Resource para formatear la respuesta}

- `/items/{item}`

  - **_class:_** ItemController
  - **_method:_** show
  - **_purpose:_** Retornar la información de un "ítem" específico del sistema con sus relaciones cargadas
  - **_@param:_** `Item $item` - Modelo del ítem obtenido por Route Model Binding
  - **_@return:_** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
  - **HTTP::Response** *200 (OK)*
  - **Estructura de Clases:** Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
    - `ItemController` {func: show(Item $item)}
    - `Item` {Model con relaciones: section, files}
    - `ItemResource` {Resource para formatear la respuesta}

- `/items/search`

  - **_class:_** ItemController
  - **_method:_** search
  - **_purpose:_** Buscar ítems por nombre o acrónimo con filtros opcionales
  - **_@param:_** `ItemSearchRequest $request` - Parámetros de búsqueda validados
  - **_@return:_** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
  - **HTTP::Response** *200 (OK)*
  - **Estructura de Clases:** Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
    - `ItemController` {func: search(ItemSearchRequest $request)}
    - `ItemSearchRequest` {Request con validaciones de búsqueda}
    - `Item` {Model con relaciones: section, files}
    - `ItemResource` {Resource para formatear la respuesta}

### Autenticación Administrador

- `/item/{id}`

  - **_class:_** ItemController
  - **_method:_** show
  - **_purpose:_** Retornar la información de un "ítem" específico del sistema (versión administrador)
  - **_@param:_** `string $id` - Identificador único del ítem a retornar
  - **_@return:_** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
  - **HTTP::Response** *200 (OK)*
  - **Estructura de Clases:** Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
    - `ItemController` {func: show(string $id)}
    - `Item` {Model con relaciones: section, files}
    - `ItemResource` {Resource para formatear la respuesta}

## Parámetros de Búsqueda

Para el endpoint `/items/search`, se pueden enviar los siguientes parámetros:

### Query Parameters

| Parámetro | Tipo | Requerido | Descripción | Ejemplo |
|-----------|------|-----------|-------------|---------|
| `q` | string | No | Término de búsqueda para filtrar por nombre o acrónimo | `?q=ENLACES` |

### Validaciones de Búsqueda

- **q**: 
  - Tipo: `nullable|string`
  - Regex: `/^[A-ZÁÉÍÓÚÑ\s]+$/` (Solo letras mayúsculas y espacios)
  - Se convierte automáticamente a mayúsculas antes de la búsqueda

## Respuesta de Ejemplo

### GET /items
```json
[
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
]
```

### GET /items/search?q=ENLACES
```json
[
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
        "files": []
    }
]
```

## Manejo de Errores

### Error 500 - Error Interno del Servidor
```json
{
    "message": "Ocurrió un error inesperado. Inténtelo nuevamente en unos minutos."
}
```

### Error 404 - Ítem No Encontrado (solo para /items/{item} y /item/{id})
```json
{
    "message": "El ítem no existe o ya fue eliminado."
}
```

