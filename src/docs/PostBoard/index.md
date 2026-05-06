# PostBoard

PostBoard es el nombre asignado a todo el conjunto de funcionalidades que engloban al requisito de los **"Tablones de Anuncios"**

Los **Tablones de Anuncios** representan la característica que dota a la organización de la comunicación interna tanto entre **Unidades Orgánicas** específicas como al conjunto de las mismas por medio de las **Comunidades**.

## Delimitación
Los **"Tablone de Anuncios"** están representandos por medio de rutas y objetos propios del framework Laravel x12.

    Base de Datos
        - Migraciones
        - Models
        - Seeders

    Lógica del CRUD
        - Request
        - Rules
        - Controller
        - Services
        - Helpers

## Uso

Su uso se centra en las [**Unidades Orgánicas (Grupos de Trabajo)**](../OrganicUnit//index.md) y las **Comunidades (Conjunto de Unidades Orgánicas)**.


## Tabla

La tabla de **Tablones de Anuncios** asume el nombre de `post_boards`.

La tabla contiene los siguientes campos, tipo de dato, condición (nullable, required), junto a su respectiva descripción:

<table>
    <thead>
        <th colspan=5 style="text-align: center">ranks</th>
    </thead>
    <tbody>
        <tr>
            <td style="font-weight: bold">PK</td>
            <td style="font-weight: bold">rank_id</td>
            <td>int</td>
            <td>NOT NULL</td>
            <td>Clave primaria autoincremental para identificar la Jerarquía de una Unidad Orgánica</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">level</td>
            <td>int</td>
            <td>NOT NULL</td>
            <td>Nivel del rango o jerarquía.</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">name</td>
            <td>varchar(50)</td>
            <td>NOT NULL</td>
            <td>Nivel del rango o jerarquía.</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">description</td>
            <td>text</td>
            <td>NULL</td>
            <td>Descripción detallada del rango u jerarquía (opcional).</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">created_at</td>
            <td>timestampTz</td>
            <td>NOT NULL</td>
            <td>Marca de tiempo de la creación con registro de zona horario</td>
        </tr>
        <tr>
            <td></td>
            <td style="font-weight: bold">modified_at</td>
            <td>timestamp</td>
            <td>NOT NULL</td>
            <td>Marca de tiempo de la modificación con registro de zona horario</td>
        </tr>
    </tbody>
</table>

- Consultar información sobre la migración: **backend/database/migrations/2025_08_17_055059_create_ranks_table.php**

- [Modelo Relacional - tabla ranks](Completar-el-enlace-al-markdown)

### Relaciones
La tabla `ranks` presenta una **relación** de **N:1 (Uno a Muchos)** con la tabla `organic_units`

- **Relación:** Rank-> "hasMany" ->OrganicUnit;



[Consultar información sobre `organic_units`](Completar-el-enlace-al-markdown)



## Uso de Campos
La tabla `ranks` es consumida por el aplicativo por medio del **Model** `Rank`. 

El Model `Rank` presenta una distribución basada en 3 campos: **fillable, hidden, casts**

- **fillable**

    Campos que pueden ser rellenados mediante inserciones masivas.

    Se consideraron los campos **[
        'level',
        'name',
        'description'
    ]** debido a no presentar información crítica.

- **hidden**

    Campos que no serán devueltos al acceder a un registro (objeto) de la tabla `ranks`. Serán ocultados por defecto, pero aún accesibles desde la **collection** que devuelva el registro.

    Se consideró al **id** debido a [
        'id'
    ];

- **function casts**
    
    Campos que verán transformados sus tipos de dato para hacerlos más legible de cara al usuario.

    Se consideraron los campos **return [
            'created_at' => 'datetime',
            'updated_at' => 'datetime'
        ];** debido a su tipo de dato timestampTz (Poco legible y entendible hacia el usuario)

## Uso/Dependencia de Clases
- RankController
- RankRequest
- RankService
- RankModel
- UpdateRankRequest
- Helpers/DataFormatter
- Middleware/IsAdmin
- Rules/CaseInsensitiveUnique



## Información Adicional
Procura visitar los siguientes enlaces para comprender todo el funcionamiento del requisito **"Niveles Jerárquicos"**

- [APIRest - PostBoard](Completar-el-enlace-al-markdown)
    - [APIRest - PostBoard - POST](Completar-el-enlace-al-markdown)
    - [APIRest - PostBoard - GET](Completar-el-enlace-al-markdown)
    - [APIRest - PostBoard - PUT](Completar-el-enlace-al-markdown)
    - [APIRest - PostBoard - DELETE](Completar-el-enlace-al-markdown)
- [FRONTEND - PostBoard](Completar-el-enlace-al-markdown)