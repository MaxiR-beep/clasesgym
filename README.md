# 🏋️ Esparta FTC - Sitio Web de Clases Personalizadas

Sistema web completo para gestionar evaluaciones de clientes y respuestas de formularios para clases de Educación Física personalizada.

## 📋 Contenido del Proyecto

- **index.html** - Sitio web principal (Home, Formulario, Contacto)
- **admin.html** - Panel administrativo para ver respuestas
- **server.js** - Backend con Express.js
- **package.json** - Dependencias del proyecto

## 🚀 Instalación y Configuración

### Paso 1: Abrir OpenCode y crear carpeta del proyecto

1. Abre OpenCode (tu IDE)
2. Crea una nueva carpeta llamada `esparta-ftc`
3. Copia todos los archivos en esa carpeta

### Paso 2: Instalar dependencias

En la terminal de OpenCode, ejecuta:

```bash
npm install
```

Esto instalará:
- **express** - Framework web
- **pg** - Base de datos PostgreSQL
- **cors** - Permitir peticiones entre dominios
- **body-parser** - Parsear JSON

### Paso 3: Iniciar el servidor

```bash
npm start
```

Deberías ver en la terminal:
```
🏋️ Servidor ejecutándose en http://localhost:3000
📝 Formulario: http://localhost:3000
🔐 Admin: http://localhost:3000/admin.html
```

### Paso 4: Acceder al sitio

En tu navegador abre:

- **Sitio principal**: http://localhost:3000
- **Panel Admin**: http://localhost:3000/admin.html

## 🎯 Características

### Sitio Principal (index.html)

✅ **Home/Inicio**
- Presentación de Esparta FTC
- Información sobre Samantha
- Llamado a la acción

✅ **Formulario de Evaluación**
- 12 preguntas personalizadas
- Datos de contacto (nombre, email, teléfono)
- Envío automático a la base de datos

✅ **Contacto**
- Información de contacto
- Mapa embebido
- Horarios y ubicación

### Panel Admin (admin.html)

✅ **Ver todas las respuestas** en una tabla
✅ **Buscar** por nombre, email o teléfono
✅ **Ver detalles completos** de cada respuesta
✅ **Eliminar respuestas**
✅ **Descargar como CSV** para usar en Excel/Sheets

## 📱 Estructura de Datos

Cada respuesta contiene:

```
- ID (único)
- Nombre, Email, Teléfono
- Objetivo principal
- Días de entrenamiento
- Lesiones
- Experiencia en entrenamiento
- Tipo de entrenamiento preferido
- Condiciones médicas
- Nivel de actividad diaria
- Disponibilidad horaria
- Resultados esperados en 3 meses
- Dificultades pasadas
- Preferencias alimentarias
- Motivación
- Fecha y hora de respuesta
```

## 🎨 Colores del Sitio

- **Negro**: #1a1a1a (principal)
- **Rojo**: #dc143c (secundario)
- **Azul**: #0066cc (acentos)

## 📊 Base de Datos

En desarrollo local usa **PostgreSQL** (o configurá tu conexión local).

En Render usa **PostgreSQL administrado** (plan Free, 1 GB, persistente).

Para respaldar la BD desde Render:
1. Andá a tu Dashboard de Render → PostgreSQL
2. Usá la opción **Manual backup** o conectate con cualquier cliente PostgreSQL

## 🔧 Personalización

### Cambiar Información de Contacto

Edita en `index.html` (sección Contacto):

```html
<div class="contacto-item">
    <span class="contacto-label">📱 Teléfono:</span>
    <p>
        <a href="tel:+543786463985">
            (+54) 3786 463985
        </a>
    </p>
</div>
```

### Cambiar Preguntas

Las preguntas están en el formulario de `index.html`. Para agregar o cambiar:

1. Abre `index.html`
2. Busca `<!-- Preguntas -->`
3. Modifica o agrega nuevas preguntas
4. Asegúrate de actualizar también `server.js` si cambias nombres de campos

### Cambiar Colores

En `index.html` y `admin.html` busca `:root` en los estilos:

```css
:root {
    --primary-color: #1a1a1a;      /* Cambiar negro */
    --secondary-color: #dc143c;    /* Cambiar rojo */
    --accent-color: #0066cc;       /* Cambiar azul */
}
```

## 🚨 Troubleshooting

### "Error de conexión - servidor no disponible"

- Asegúrate de que ejecutaste `npm start`
- Verifica que en la terminal no hay errores
- Espera 2-3 segundos después de ejecutar

### "npm command not found"

- Necesitas instalar Node.js primero
- Descárgalo de: https://nodejs.org/
- Reinicia OpenCode después

### "Port 3000 already in use"

- Otro programa está usando el puerto 3000
- Opción 1: Cierra otros programas
- Opción 2: Edita el puerto en `server.js` (línea `const PORT = 3000`)

### Base de datos vacía

- Las respuestas se guardan automáticamente
- Si no ve respuestas, verifica en la consola del navegador (F12) si hay errores
- Comprueba que el servidor esté corriendo

## 🚀 Despliegue en Render (Gratis)

### 1. Subí el proyecto a GitHub

Creá un repositorio en GitHub y subí todos los archivos (excepto `node_modules/`).

### 2. Crear la base de datos en Render

1. Andá a https://dashboard.render.com
2. Click en **New +** → **PostgreSQL**
3. Elegí el plan **Free** (1 GB, expira después de 90 días)
4. Ponele nombre: `esparta-ftc-db`, database: `esparta_ftc`
5. Una vez creada, copiá el **Internal Database URL** (lo vas a necesitar)

### 3. Crear el Web Service

1. En Render, click en **New +** → **Web Service**
2. Conectá tu repositorio de GitHub
3. Configuración:
   - **Name**: `esparta-ftc`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: **Free**
4. En la sección **Environment Variables**, agregá:
   - **Key**: `DATABASE_URL`
   - **Value**: (pegá el Internal Database URL de PostgreSQL)
5. Click en **Create Web Service**

### 4. ¡Listo!

Render te va a dar una URL como `https://esparta-ftc.onrender.com`

- El sitio va a estar disponible 24/7 (se duerme a los 15 min de inactividad, pero se despierta solo al recibir una visita)
- Los datos **nunca se pierden** porque PostgreSQL es persistente
- Podés renovar la BD gratis por otros 90 días al vencer

## 📞 Soporte

Si tienes problemas:

1. Abre la consola del navegador (F12)
2. Ve a la pestaña "Console" para ver errores
3. Verifica los mensajes en la terminal de OpenCode
4. Asegúrate que todos los archivos están en la misma carpeta

## 🎓 Próximos pasos

Sugerencias para mejorar:

- ✅ Agregar autenticación (login con contraseña para admin)
- ✅ Enviar emails automáticos a los usuarios
- ✅ Gráficos y estadísticas de respuestas
- ✅ Sistema de citas en línea
- ✅ Pago en línea para clases

---

**¡Listo! Tu sitio web ya está funcionando. 💪**

Accede a:
- 🌐 Sitio: http://localhost:3000
- 🔐 Admin: http://localhost:3000/admin.html
