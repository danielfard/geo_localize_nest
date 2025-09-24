# Geo Processor API

Una aplicación NestJS que actúa como proxy y caché para un servicio FastAPI de procesamiento geográfico.

## Descripción

Esta aplicación está diseñada para procesar coordenadas geográficas y calcular centroides y límites geográficos. Funciona como una capa intermedia entre el cliente y un servicio FastAPI que ejecuta el procesamiento real de datos geográficos.

### Características principales

- **Proxy inteligente**: Redirige las peticiones a un servicio FastAPI en el puerto 8000
- **Sistema de caché**: Implementa caché en memoria para optimizar el rendimiento
- **Validación de datos**: Valida las coordenadas de entrada usando class-validator
- **Documentación automática**: Incluye Swagger/OpenAPI para documentación de la API
- **Manejo de errores**: Gestión robusta de errores con respuestas HTTP apropiadas

## Arquitectura

La aplicación se basa en:

- **NestJS**: Framework principal para la API REST
- **FastAPI**: Servicio backend en Python (puerto 8000) que realiza el procesamiento geográfico
- **Sistema de caché**: Almacenamiento temporal en memoria para optimizar consultas repetidas
- **Swagger**: Documentación automática de la API

## Instalación

```bash
# Instalar dependencias
npm install
```

## Configuración

### Variables de entorno

- `PORT`: Puerto donde ejecutar la aplicación (por defecto: 3000)
- `GEO_PY_URL`: URL del servicio FastAPI (por defecto: http://127.0.0.1:8000)
- `GEO_CACHE_TTL_MS`: Tiempo de vida del caché en milisegundos (por defecto: 60000)

### Ejemplo de configuración

```bash
# .env
PORT=3000
GEO_PY_URL=http://127.0.0.1:8000
GEO_CACHE_TTL_MS=60000
```

## Uso

### Desarrollo

```bash
# Modo desarrollo con recarga automática
npm run start:dev

# Modo desarrollo normal
npm run start
```

### Producción

```bash
# Compilar y ejecutar en modo producción
npm run build
npm run start:prod
```

## API Endpoints

### POST /geo/process

Procesa un conjunto de coordenadas geográficas y devuelve el centroide y límites.

**Request Body:**
```json
{
  "points": [
    { "lat": 40.7128, "lng": -74.006 },
    { "lat": 34.0522, "lng": -118.2437 }
  ]
}
```

**Response:**
```json
{
  "centroid": {
    "lat": 37.3825,
    "lng": -96.1248
  },
  "bounds": {
    "north": 40.7128,
    "south": 34.0522,
    "east": -74.006,
    "west": -118.2437
  }
}
```

### Documentación de la API

Una vez que la aplicación esté ejecutándose, puedes acceder a la documentación interactiva de Swagger en:

```
http://localhost:3000/docs
```

## Pruebas

```bash
# Pruebas unitarias
npm run test

# Pruebas e2e
npm run test:e2e

# Cobertura de pruebas
npm run test:cov
```

## Requisitos del sistema

- Node.js (versión 18 o superior)
- Servicio FastAPI ejecutándose en el puerto 8000
- npm o yarn para gestión de dependencias

## Dependencias principales

- `@nestjs/core`: Framework principal
- `@nestjs/common`: Utilidades comunes
- `@nestjs/swagger`: Documentación automática
- `class-validator`: Validación de datos
- `class-transformer`: Transformación de datos
