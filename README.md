# Asistente de Voz con OpenAI

Una aplicación web que implementa un asistente de voz usando la API Realtime de OpenAI con arquitectura Speech-to-Speech.

## Características

- Círculo negro animado que pulsa suavemente
- Cuando la IA habla, el círculo se mueve más rápido y bruscamente
- Botón para activar/desactivar el micrófono
- Integración con OpenAI Realtime API

## Instalación

1. Instalar las dependencias:
```bash
npm install
```

2. Ejecutar el servidor de desarrollo:
```bash
npm run dev
```

3. Abrir en el navegador la URL que aparece en la terminal (generalmente http://localhost:5173)

## Uso

1. Haz clic en el botón "Activar micrófono"
2. Permite el acceso al micrófono cuando el navegador lo solicite
3. Habla con el asistente
4. El círculo se animará cuando la IA responda
5. Haz clic nuevamente en el botón para desactivar el micrófono

## Notas

- Asegúrate de tener una conexión a Internet estable
- El micrófono requiere permisos del navegador
- La API key está incluida en el código (en producción debería estar en variables de entorno)
