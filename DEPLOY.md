# Guía de Deployment en GitHub y Vercel

## Paso 1: Preparar el proyecto para GitHub

### 1.1 Inicializar Git (si no lo has hecho)

```bash
git init
```

### 1.2 Agregar todos los archivos

```bash
git add .
```

### 1.3 Hacer el primer commit

```bash
git commit -m "Initial commit: Asistente de voz con OpenAI"
```

## Paso 2: Subir a GitHub

### 2.1 Crear un repositorio en GitHub

1. Ve a [GitHub.com](https://github.com)
2. Haz clic en el botón "+" en la esquina superior derecha
3. Selecciona "New repository"
4. Nombre del repositorio: `e-voice` (o el nombre que prefieras)
5. **NO marques** "Initialize this repository with a README" (ya tenemos archivos)
6. Haz clic en "Create repository"

### 2.2 Conectar y subir el código

GitHub te mostrará comandos similares a estos. Ejecuta estos comandos en tu terminal:

```bash
# Agregar el repositorio remoto (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/e-voice.git

# Cambiar a la rama main (si no estás en ella)
git branch -M main

# Subir el código
git push -u origin main
```

**Nota**: GitHub puede pedirte autenticación. Si es la primera vez, puedes usar GitHub CLI o un token de acceso personal.

## Paso 3: Deploy en Vercel

### 3.1 Crear cuenta en Vercel (si no tienes una)

1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en "Sign Up"
3. Elige "Continue with GitHub" para conectar tu cuenta de GitHub

### 3.2 Importar el proyecto

1. Una vez en Vercel, haz clic en "Add New..." → "Project"
2. Verás una lista de tus repositorios de GitHub
3. Encuentra `e-voice` y haz clic en "Import"

### 3.3 Configurar el proyecto

Vercel detectará automáticamente que es un proyecto de Vite. La configuración debería ser:

- **Framework Preset**: Vite
- **Root Directory**: `./` (raíz)
- **Build Command**: `npm run build` (ya está en package.json)
- **Output Directory**: `dist` (Vite lo genera automáticamente)
- **Install Command**: `npm install`

### 3.4 Configurar Variables de Entorno (IMPORTANTE)

1. En la sección "Environment Variables", haz clic en "Add"
2. Agrega la variable:
   - **Name**: `VITE_OPENAI_API_KEY`
   - **Value**: `tu_api_key_de_openai_aqui`
3. Haz clic en "Save"

### 3.5 Hacer el deploy

1. Haz clic en "Deploy"
2. Vercel construirá y desplegará tu aplicación
3. Cuando termine, obtendrás una URL como: `https://e-voice.vercel.app`

## Paso 4: Actualizaciones futuras

Cada vez que hagas `git push` a la rama `main` en GitHub, Vercel automáticamente:
1. Detectará los cambios
2. Construirá la nueva versión
3. La desplegará automáticamente

## Troubleshooting

### Si el build falla en Vercel:
- Verifica que todas las dependencias estén en `package.json`
- Asegúrate de que el script `build` funcione localmente (`npm run build`)
- Revisa los logs de build en Vercel para ver el error específico

### Si la API key no funciona:
- Verifica que la variable de entorno esté configurada correctamente
- Asegúrate de que el código use `import.meta.env.VITE_OPENAI_API_KEY`
- Verifica que la API key sea válida

## Nota de Seguridad

⚠️ **IMPORTANTE**: La API key de OpenAI está expuesta en el código del cliente (navegador). Cualquiera puede verla en las herramientas de desarrollador. Para producción, considera:

1. Usar un backend intermedio que maneje la API key
2. Implementar rate limiting
3. Considerar usar API keys con restricciones de dominio en OpenAI
