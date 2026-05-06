# PostBoard
Dentro de la funcionalidad de PostBoard, la función POST es utilizada para cumplir con los requerimientos que necesiten de un tratamiento especial y personalizada de la lógica de ingreso de datos. 

Esto debido a que la **inserción de un OrganicUnit** trae consigo el **uso de 1 tabla** de la Base de Datos:
- post_boards

NOTA => A lo largo de toda esta página encontrará mensajes resaltados como enlaces, estos lo llevarán a diversas partes de la documentación para que pueda ampliar su entendimiento respecto al sistema. Adicionalmente, en la parte final encontrará todos los enlaces presentados a lo largo de esta página.

### `/insert-post-board`

#### Información general
- ***class:*** PostBoardController
- ***method:*** store
- ***purpose:*** Registrar un nuevo "Tablón de anuncios" dentro del sistema
- ***@param:*** `\App\Http\Requests\PostBoard\CreatePostBoardRequest $request` $request - Información de registro del tablón de anuncios
- ***@return:*** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
- **HTTP::Response** *201 (CREATED)*

#### Estructura de clases
Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
  - **PostBoardController** {func: show(string $id)}
  - **PostBoardRequest** {func: show(string $id)}
  - **PostBoardService** {
    path: backend/app/Services/PostBoardService.php
    func: show(string $id)}
  - **PostBoardResource** {}

#### Parámetros de uso
Para utilizar el endpoint `/insert-post-board`, es necesario enviar junto a la URL de la petición la siguiente información:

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
                    <td>post_boardable_type</td>
                    <td>['required', 'string', 'in:organic_unit,community']</td>
                    <td>Tipo de model (Tabla) a la cual se asociará el tablón de anuncios. Solo alias definidos. Forma parte de la relación polimórfica</td>
                    <td>string</td>
                </tr>
                <!-- Segunda Fila -->
                <tr>
                    <td>post_boardable_id</td>
                    <td>['required', 'integer', new PolymorphicExists('post_boardable_type')]</td>
                    <td>Identificar único del registro del Modelo referenciado. Solo número enteros. Debe existir dentro del modelo definido</td>
                    <td>int</td>
                </tr>
            </tbody>
        </table>

<br>

#### Ejemplo

##### ORGANIC_UNIT
- **Request:**
  ```HTTP
  GET /api/insert-post-board HTTP/1.1
  
  Host: 127.0.0.1:8000 (default)
  Content-Type: application/json
  Authorization: Bearer <token_jwt>
    
    body:
    {
        "post_boardable_id" : 3,
        "post_boardable_type": "organic_unit",
    }
  ```

- **Response:**
  ```json  
    {
        "id": 11,
        "post_boardable_id": 5,
        "post_boardable_type": "organic_unit",
        "is_active": null,
        "is_main": null
    }
  ```

##### COMMUNITY
- **Request:**
  ```HTTP
  GET /api/insert-post-board HTTP/1.1
  
  Host: 127.0.0.1:8000 (default)
  Content-Type: application/json
  Authorization: Bearer <token_jwt>
    
    body:
    {
        "post_boardable_id" : 2,
        "post_boardable_type": "community",
    }
  ```

- **Response:**
  ```json  
    {
        "id": 12,
        "post_boardable_id": 2,
        "post_boardable_type": "community",
        "is_active": null,
        "is_main": null
    }
  ```