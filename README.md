# Directorio de Candidatos

API en Node/Express y frontend en React (Vite). Los datos viven en memoria y se reinician con el servidor.

## Requisitos
Node.js 20.19 o superior.

## Instalar
```bash
npm run install:all
```

## Correr en desarrollo (dos terminales)
```bash
npm run dev:backend    # http://localhost:3000
npm run dev:frontend   # http://localhost:5173
```

## Pruebas
```bash
npm test
```


## API
| Método | Ruta        |          Respuesta           |
|--------|-------------|------------------------------|
| GET    | /candidates | 200, lista de `{ id, name }` |
| POST   | /candidates | 201, candidato creado; 400 si el nombre no es válido |

## Decisiones técnicas
- **Actualización tras el registro:** el frontend incorpora al estado el candidato devuelto por el POST. Así refleja el registro confirmado de inmediato y evita una petición GET adicional.
- **Vite:** arranque rápido y poca configuración. Su proxy evita usar CORS en desarrollo.
- **Un solo servicio en producción:** Express sirve el frontend compilado, así el despliegue es más simple.
- **`fetch` y un hook propio:** para dos endpoints no hace falta Axios ni una librería de estado.
- **Manejo de errores:** validación en el servidor, tiempo límite de 8 s, mensaje con botón para reintentar y el texto escrito se conserva si el POST falla.
- **`node:test`:** pruebas de la API sin dependencias extra.
