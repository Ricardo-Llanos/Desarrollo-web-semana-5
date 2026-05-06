# Item

Item es el nombre asignado a todo el conjunto de funcionalidades que engloban al requisito de los **"Ítems del Sistema"**

Los **Ítems del Sistema** representan elementos o recursos que pueden ser organizados dentro de secciones específicas, permitiendo una estructura jerárquica y organizada de contenido dentro de la intranet municipal.

## Delimitación
Los **"Ítems del Sistema"** están representados por medio de rutas y objetos propios del framework Laravel.

    Base de Datos
        - Migraciones
        - Models
        - Seeders

    Lógica del CRUD
        - Request
        - Controller
        - Services
        - Resources

## Uso

Su uso se centra en la **organización de contenido** dentro de **Secciones** específicas, permitiendo:
- Crear enlaces de interés
- Organizar documentación
- Estructurar información por categorías
- Gestionar recursos multimedia (iconos y documentos)

## Tabla

La tabla de **Ítems del Sistema** asume el nombre de `items`.

La tabla contiene los siguientes campos, tipo de dato, condición (nullable, required), junto a su respectiva descripción:

<table>
    <thead>
        <th colspan=5 style="text-align: center">items</th>
    </thead>
    <tbody>
        <tr>
            <td style="font-weight: bold">PK</td>
            <td style="font-weight: bold">id</td>
            <td>int</td>
            <td>NOT NULL</td>
            <td>Clave primaria autoincremental para identificar un ítem del sistema</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">name</td>
            <td>varchar(100)</td>
            <td>NOT NULL</td>
            <td>Nombre del ítem (único en el sistema)</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">acronym</td>
            <td>varchar(10)</td>
            <td>NOT NULL</td>
            <td>Siglas o acrónimo del ítem (único en el sistema)</td>
        </tr>
        <tr>
            <td>FK</td>
            <td style="font-weight: bold">section_id</td>
            <td>int</td>
            <td>NOT NULL</td>
            <td>Clave foránea que referencia a la sección a la que pertenece el ítem</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">url</td>
            <td>varchar(500)</td>
            <td>NOT NULL</td>
            <td>URL del enlace asociado al ítem</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">icon</td>
            <td>varchar(255)</td>
            <td>NULL</td>
            <td>Ruta del archivo de icono del ítem (opcional)</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">documentation</td>
            <td>varchar(255)</td>
            <td>NULL</td>
            <td>Ruta del archivo de documentación del ítem (opcional)</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">created_at</td>
            <td>timestampTz</td>
            <td>NOT NULL</td>
            <td>Marca de tiempo de la creación con registro de zona horaria</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">updated_at</td>
            <td>timestampTz</td>
            <td>NOT NULL</td>
            <td>Marca de tiempo de la modificación con registro de zona horaria</td>
        </tr>
    </tbody>
</table>

- Consultar información sobre la migración: **backend/database/migrations/2025_09_24_040116_create_items_table.php**

### Tabla de Archivos

Los ítems pueden tener archivos asociados almacenados en la tabla `file_items`:

<table>
    <thead>
        <th colspan=5 style="text-align: center">file_items</th>
    </thead>
    <tbody>
        <tr>
            <td style="font-weight: bold">PK</td>
            <td style="font-weight: bold">id</td>
            <td>int</td>
            <td>NOT NULL</td>
            <td>Clave primaria autoincremental para identificar un archivo</td>
        </tr>
        <tr>
            <td>FK</td>
            <td style="font-weight: bold">item_id</td>
            <td>int</td>
            <td>NOT NULL</td>
            <td>Clave foránea que referencia al ítem al que pertenece el archivo</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">file_path</td>
            <td>varchar(200)</td>
            <td>NOT NULL</td>
            <td>Ruta del archivo en el sistema de archivos (único)</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">file_name</td>
            <td>varchar(200)</td>
            <td>NOT NULL</td>
            <td>Nombre original del archivo</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">file_extension</td>
            <td>varchar(10)</td>
            <td>NOT NULL</td>
            <td>Extensión del archivo</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">file_type</td>
            <td>varchar(50)</td>
            <td>NOT NULL</td>
            <td>Tipo de archivo (icon, documentation)</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">created_at</td>
            <td>timestampTz</td>
            <td>NOT NULL</td>
            <td>Marca de tiempo de la creación con registro de zona horaria</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">updated_at</td>
            <td>timestampTz</td>
            <td>NOT NULL</td>
            <td>Marca de tiempo de la modificación con registro de zona horaria</td>
        </tr>
    </tbody>
</table>

- Consultar información sobre la migración: **backend/database/migrations/2025_09_24_040415_create_file_items_table.php**

### Relaciones
La tabla `items` presenta las siguientes **relaciones**:

- **Relación N:1 (Muchos a Uno)** con la tabla `sections`
  - **Relación:** Item-> "belongsTo" ->Section;

- **Relación 1:N (Uno a Muchos)** con la tabla `file_items`
  - **Relación:** Item-> "hasMany" ->FileItem;

## Uso de Campos
La tabla `items` es consumida por el aplicativo por medio del **Model** `Item`. 

El Model `Item` presenta una distribución basada en 3 campos: **fillable, hidden, casts**

- **fillable**

    Campos que pueden ser rellenados mediante inserciones masivas.

    Se consideraron los campos **[
        'name',
        'acronym',
        'section_id',
        'url',
        'icon',
        'documentation'
    ]** debido a no presentar información crítica.

- **hidden**

    Campos que no serán devueltos al acceder a un registro (objeto) de la tabla `items`. Serán ocultados por defecto, pero aún accesibles desde la **collection** que devuelva el registro.

    No se consideró ningún campo como hidden.

- **function casts**
    
    Campos que verán transformados sus tipos de dato para hacerlos más legible de cara al usuario.

    Se consideraron los campos **return [
            'created_at' => 'datetime',
            'updated_at' => 'datetime'
        ];** debido a su tipo de dato timestampTz (Poco legible y entendible hacia el usuario)

## Uso/Dependencia de Clases
- ItemController
- Item\CreateItemRequest
- Item\UpdateItemRequest
- Item\ItemSearchRequest
- ItemService
- IconService
- ItemResource

## Información Adicional
Procura visitar los siguientes enlaces para comprender todo el funcionamiento del requisito **"Ítems del Sistema"**

- [APIRest - Item](API.md)
    - [APIRest - Item - GET](API/GET.md)
    - [APIRest - Item - POST](API/POST.md)
    - [APIRest - Item - PUT](API/PUT.md)
    - [APIRest - Item - DELETE](API/DELETE.md)
- [IconService - Procesamiento de Iconos](IconService.md)
- [FRONTEND - Item](Completar-el-enlace-al-markdown)

