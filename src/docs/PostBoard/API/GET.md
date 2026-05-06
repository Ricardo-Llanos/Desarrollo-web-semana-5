# APIRest - GET

La API Rest dedicada a la funcionalidad de `PostBoard` cuenta con una serie de métodos | endpoints los cuales requieren de una solicitud de tipo GET.

En Laravel podemos definir este tipo de rutas mediante la siguiente línea de código: `Route::get(...)`

## Código
Dentro del código, podemos encontrar los endpoints de la API dentro de 

## Métodos

La funcionalidad `PostBoard` cuenta con la siguiente serie de endpoints de tipo **GET**:

### `/post-board/{id}`

#### Información general
  - ***class:*** PostBoardController
  - ***method:*** show
  - ***purpose:*** Retornar únicamente la información de un *"tablón de anuncios"* específico en base al id
  - ***@param:*** string $id
  - ***@return:*** \Illuminate\Http\JsonResponse {array $data} - Información de los registros post-board
  - **HTTP::Response** *200 (OK)*

#### Estructura de clases
Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
  - **PostBoardController** {func: show(string $id)}
  - **PostBoardRequest** {func: show(string $id)}
  - **PostBoardService** {
    path: backend/app/Services/PostBoardService.php
    func: show(string $id)}
  - **PostBoardResource** {}

#### Parámetros de uso
Para utilizar el endpoint `/post-board/{id}`, es necesario enviar junto a la URL de la petición la siguiente información:

| Parámetro | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `id` | int | Sí | Identificar único del PostBoard a devolver |

<br>

#### Validación de Búsqueda
- **id**:
  - *Tipo:* `int`
  - *Requisito:* Existir dentro de la tabla `post_boards`

#### Ejemplo

- **Request:**
  ```HTTP
  GET /api/post-board/3 HTTP/1.1
  
  Host: 127.0.0.1:8000 (default)
  Content-Type: application/json
  Authorization: Bearer <token_jwt>
  ```

- **Response:**
  ```json
  {
    "id": 3,
    "post_boardable_id": 2,
    "post_boardable_type": "organic_unit",
    "is_active": true,
    "is_main": false,
    "post_boardable": {
        "id": 2,
        "rank_id": 2,
        "name": "ÓRGANO DE CONTROL INSTITUCIONAL",
        "acronyms": "OCI",
        "description": null
    },
    "posts": []
  } 
  ```

<br>
<br>
<br>
<br>

### `/post-board-model/{type}/{id}`

#### Información general
  - ***class:*** PostBoardController
  - ***method:*** showByModel
  - ***purpose:*** Retornar únicamente la información de un *"tablón de anuncios"* específico en base al *"post_boardable_id"* y *"post_boardable_type"*
  - ***@param:*** string $id
  - ***@return:*** \Illuminate\Http\JsonResponse {array $data} - Información de los registros post-board


#### Estructura de clases
Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
  - **PostBoardRequest** {func: show(string $id)}
  - **PostBoardService** {
    path: backend/app/Services/PostBoardService.php
    func: show(string $id)}
  - **PostBoardResource** {}

#### Parámetros de uso
Para utilizar el endpoint `/post-board-model/{type}/{id}`, es necesario enviar junto a la URL de la petición la siguiente información:

| Parámetro | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `type` | string | Sí | PostBoard del modelo a devolver |
| `id` | int | Sí | Identificar del organic_unit y community del PostBoard a devolver |

<br>

#### Validación de Búsqueda
- **type**: 
  - *Tipo:* `string`
  - *Requisito:* Existir dentro de los alias de los modelos: `in:organic_unit,community` 

- **id**:
  - *Tipo:* `int`
  - *Requisito:* Existir dentro de la tabla del modelo elegido: `organic_unit` u `community`
  - *Nota:* El `id` no pertenece al Tablón de Anuncios (*PostBoard*), sino al `registro` de una `Unidad Orgánica` u `Comunidad` de la cual queremos extraer su Tablón de Anuncios.

#### Ejemplo

##### ORGANIC_UNIT
- **Request:**
  ```HTTP
  GET /api/post-board-model/organic_unit/3 HTTP/1.1
  
  Host: 127.0.0.1:8000 (default)
  Content-Type: application/json
  Authorization: Bearer <token_jwt>
  ```

- **Response:**
  ```json
  {
    "id": 4,
    "post_boardable_id": 3,
    "post_boardable_type": "organic_unit",
    "is_active": true,
    "is_main": false,
    "post_boardable": {
        "id": 3,
        "rank_id": 2,
        "name": "PROCURADURÍA PÚBLICA MUNICIPAL",
        "acronyms": "PPM",
        "description": null
    },
    "posts": []
  }
  ```

##### COMMUNITY
- **Request:**
  ```HTTP
  GET /api/post-board-model/community/1 HTTP/1.1
  
  Host: 127.0.0.1:8000 (default)
  Content-Type: application/json
  Authorization: Bearer <token_jwt>
  ```

- **Response:**
  ```json
  {
    "id": 2,
    "post_boardable_id": 1,
    "post_boardable_type": "community",
    "is_active": true,
    "is_main": false,
    "post_boardable": {
        "id": 1,
        "name": "CommunityTest"
    },
    "posts": []
  }
  ```
