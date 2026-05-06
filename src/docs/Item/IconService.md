# IconService

El `IconService` es un servicio especializado que se encarga del procesamiento y validación de archivos de iconos para los ítems del sistema.

## Ubicación
**Archivo:** `backend/app/Services/IconService.php`

## Propósito
Proporcionar funcionalidades para el procesamiento, validación y almacenamiento de archivos de iconos con especificaciones específicas de dimensiones y formatos.

## Características Principales

### ✅ Validaciones Implementadas
- **Dimensiones mínimas**: 50x50 píxeles
- **Dimensiones recomendadas**: Máximo 200x200 píxeles (con advertencia si se excede)
- **Formatos soportados**: PNG, JPG, JPEG, GIF, WebP, SVG
- **Tamaño máximo**: 2MB
- **Validación de tipo MIME**: Verificación de tipos de archivo válidos

### 🔧 Características Técnicas
- **Sin dependencias externas**: No requiere GD ni Imagick
- **Manejo de errores**: Mensajes claros para problemas de validación
- **Almacenamiento**: Integración con el sistema de archivos de Laravel
- **Logging**: Registro de advertencias para iconos con dimensiones grandes

## Métodos Públicos

### `processIcon(UploadedFile $file, string $storagePath): string`

Procesa y valida un archivo de icono según las especificaciones del sistema.

**Parámetros:**
- `$file` - Archivo subido a través del formulario
- `$storagePath` - Ruta donde se almacenará el archivo procesado

**Retorna:**
- `string` - Ruta del archivo almacenado

**Excepciones:**
- `InvalidArgumentException` - Si el archivo no es una imagen válida
- `InvalidArgumentException` - Si no se puede obtener información de la imagen
- `InvalidArgumentException` - Si el icono no cumple con las dimensiones mínimas

**Ejemplo de uso:**
```php
$iconService = new IconService();
$storagePath = "item_files/1/icons/icon.png";
$processedPath = $iconService->processIcon($uploadedFile, $storagePath);
```

### `validateImageFile(UploadedFile $file): bool`

Valida que un archivo sea una imagen válida según los criterios del sistema.

**Parámetros:**
- `$file` - Archivo a validar

**Retorna:**
- `bool` - `true` si el archivo es válido, `false` en caso contrario

**Criterios de validación:**
- Archivo válido (no corrupto)
- Tipo MIME permitido
- Tamaño máximo de 2MB

### `getImageInfo(UploadedFile $file): array`

Obtiene información detallada de una imagen sin procesarla.

**Parámetros:**
- `$file` - Archivo de imagen

**Retorna:**
- `array` - Información de la imagen con las siguientes claves:
  - `width` - Ancho en píxeles
  - `height` - Alto en píxeles
  - `mime_type` - Tipo MIME del archivo
  - `size` - Tamaño del archivo en bytes

**Excepciones:**
- `InvalidArgumentException` - Si no se puede obtener información de la imagen

## Integración con ItemService

El `IconService` se integra automáticamente con el `ItemService` para el procesamiento de iconos tanto en la creación como en la actualización de ítems.

### Flujo de Integración

1. **Creación de Ítem**: Al crear un nuevo ítem con icono
2. **Actualización de Ítem**: Al actualizar un ítem existente con nuevo icono
3. **Validación Automática**: Se ejecutan todas las validaciones automáticamente
4. **Almacenamiento**: El archivo se almacena en la ruta especificada

## Configuración

### Almacenamiento
El servicio utiliza la configuración de almacenamiento definida en `config/app_settings.php`:
```php
'storage' => [
    'USER' => 'local' // o el disco configurado
]
```

### Estructura de Directorios
Los iconos se almacenan en la siguiente estructura:
```
storage/app/private/item_files/{item_id}/icons/{filename}
```

## Manejo de Errores

### Errores de Validación
- **Archivo no válido**: "El archivo de icono no es una imagen válida."
- **Dimensiones insuficientes**: "El icono debe tener al menos 50x50 píxeles."
- **Información no disponible**: "No se pudo obtener información de la imagen."

### Advertencias
- **Dimensiones grandes**: Se registra un log de advertencia cuando el icono excede 200x200 píxeles, pero se permite la subida.

## Ejemplos de Uso

### Validación Básica
```php
$iconService = new IconService();

if ($iconService->validateImageFile($uploadedFile)) {
    // El archivo es válido, proceder con el procesamiento
    $path = $iconService->processIcon($uploadedFile, $storagePath);
} else {
    // El archivo no es válido
    throw new InvalidArgumentException('Archivo de icono inválido');
}
```

### Obtención de Información
```php
$iconService = new IconService();
$info = $iconService->getImageInfo($uploadedFile);

echo "Dimensiones: {$info['width']}x{$info['height']}";
echo "Tipo: {$info['mime_type']}";
echo "Tamaño: {$info['size']} bytes";
```

## Consideraciones de Rendimiento

- **Sin redimensionamiento**: El servicio no redimensiona automáticamente las imágenes
- **Validación ligera**: Las validaciones son rápidas y no requieren procesamiento pesado
- **Almacenamiento directo**: Los archivos se almacenan tal como se suben (después de la validación)

## Dependencias

- **Laravel Storage**: Para el manejo de archivos
- **PHP getimagesize()**: Para obtener información de las imágenes
- **Laravel Log**: Para el registro de advertencias

## Notas de Desarrollo

- El servicio está diseñado para ser ligero y no requerir extensiones adicionales de PHP
- Las validaciones son estrictas para mantener la calidad de los iconos
- Se recomienda que los iconos sean redimensionados antes de la subida para obtener el mejor rendimiento
