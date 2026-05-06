# APIRest - GET

La API Rest dedicada a la funcionalidad de `Worker` cuenta con una serie de métodos | endpoints los cuales requieren de una solicitud de tipo GET.

En Laravel podemos definir este tipo de rutas mediante la siguiente línea de código: `Route::get(...)`

## Métodos

La funcionalidad `Worker` cuenta con la siguiente serie de endpoints de tipo **GET**:

- `/worker/{id}`

  - **_class:_** WorkerController
  - **_method:_** show
  - **_purpose:_** Retornar la información de un "trabajador" específico del sistema.
  - **_@param:_** `string $id` Identificar única del "worker" a retornar
  - **_@return:_** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
  - **Estructura de Clases:** Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
    - `WorkerController` {func: show(string $id)}
    - `UserRepository` {func: getWorkerWithRelations(string $id)}
    - `WorkerDetailResource` {}

- `/workers`
  - **_class:_** WorkerController
  - **_method:_** index
  - **_purpose:_** Retornar la información de todos los "trabajadores" del sistema.
  - **_@param:_**
  - **_@return:_** `\Illuminate\Http\JsonResponse` {array $data} - Respuesta y datos del servidor
    - **Estructura de Clases:** Estructura de clases necesaria para llevar a cabo la funcionalidad del endpoint
    - `WorkerController` {func: show(string $id)}
    - `UserRepository` {func: getWorkerWithRelations(string $id)}
    - `WorkerDetailResource` {}