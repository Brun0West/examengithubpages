# 🚀 Guía de Despliegue

## Preparación del Proyecto

### ✅ Verificación Previa

Antes de desplegar, asegúrate de que:
- [ ] El archivo `index.html` existe en la raíz del proyecto
- [ ] Todos los enlaces relativos usan `./` (ej: `./exam.html`, `./index.html`)
- [ ] Los archivos están libres de errores
- [ ] Has probado la aplicación localmente

---

## 🌐 Opción 1: GitHub Pages

### Paso 1: Crear Repositorio en GitHub

1. Ve a [GitHub](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** → **"New repository"**
3. Nombra tu repositorio (ej: `sistema-examenes`)
4. Marca como **público** (requerido para GitHub Pages gratis)
5. **NO** marques "Add a README file" (ya tienes uno)
6. Haz clic en **"Create repository"**

### Paso 2: Subir el Proyecto

Abre PowerShell en la carpeta del proyecto y ejecuta:

```powershell
# Inicializar Git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit - Sistema de Exámenes"

# Conectar con GitHub (reemplaza TU_USUARIO y TU_REPO)
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git

# Subir los archivos
git branch -M main
git push -u origin main
```

### Paso 3: Activar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, busca **Pages**
4. En **Source**, selecciona:
   - Branch: `main`
   - Folder: `/ (root)`
5. Haz clic en **Save**
6. Espera 1-2 minutos

### Paso 4: Acceder a tu Sitio

Tu aplicación estará disponible en:
```
https://TU_USUARIO.github.io/TU_REPO/
```

---

## 🔷 Opción 2: Vercel (Recomendado - Más Rápido)

### Método A: Desde GitHub (Recomendado)

1. Sube tu proyecto a GitHub (sigue pasos 1-2 de GitHub Pages arriba)
2. Ve a [Vercel](https://vercel.com)
3. Haz clic en **"Sign Up"** o **"Log In"** con GitHub
4. Haz clic en **"Add New Project"**
5. Selecciona tu repositorio
6. Haz clic en **"Import"**
7. Deja la configuración por defecto
8. Haz clic en **"Deploy"**
9. ¡Listo! Tu app estará en: `https://TU_PROYECTO.vercel.app`

### Método B: Vercel CLI

```powershell
# Instalar Vercel CLI
npm i -g vercel

# Navegar a tu proyecto
cd "c:\Users\USUARIO\Documents\experimentos\aver2"

# Desplegar (primera vez)
vercel

# Sigue las instrucciones:
# - Set up and deploy? → Yes
# - Which scope? → Tu cuenta
# - Link to existing project? → No
# - Project name? → sistema-examenes (o el que quieras)
# - In which directory? → ./ (dejar por defecto)
# - Want to override settings? → No

# Desplegar a producción
vercel --prod
```

Tu app estará disponible en: `https://TU_PROYECTO.vercel.app`

---

## 📱 Opción 3: Netlify

### Método A: Drag & Drop

1. Ve a [Netlify](https://netlify.com)
2. Regístrate o inicia sesión
3. Haz clic en **"Add new site"** → **"Deploy manually"**
4. Arrastra toda la carpeta del proyecto
5. ¡Listo! URL: `https://random-name.netlify.app`

### Método B: Desde GitHub

1. Sube tu proyecto a GitHub
2. En Netlify, haz clic en **"Add new site"** → **"Import from Git"**
3. Conecta con GitHub
4. Selecciona tu repositorio
5. Deploy settings:
   - Build command: (dejar vacío)
   - Publish directory: (dejar vacío o poner `.`)
6. Haz clic en **"Deploy site"**

---

## 🔧 Actualizaciones Futuras

### GitHub Pages
```powershell
git add .
git commit -m "Descripción de cambios"
git push
```
Los cambios se reflejarán en 1-2 minutos.

### Vercel (con Git conectado)
```powershell
git add .
git commit -m "Descripción de cambios"
git push
```
Vercel desplegará automáticamente los cambios.

### Vercel CLI
```powershell
vercel --prod
```

### Netlify (con Git conectado)
```powershell
git add .
git commit -m "Descripción de cambios"
git push
```
Netlify desplegará automáticamente.

---

## 🐛 Solución de Problemas

### Error: "Page not found" en GitHub Pages
- Verifica que `index.html` esté en la raíz
- Espera 5 minutos y limpia caché del navegador
- Asegúrate de que el repositorio es público

### Error: "Failed to load resource" 
- Verifica que todos los enlaces sean relativos: `./archivo.html`
- No uses rutas absolutas como `/archivo.html`

### LocalStorage no funciona en GitHub Pages
- Verifica que uses HTTPS (no HTTP)
- GitHub Pages usa HTTPS por defecto, así que debería funcionar

### Los estilos no cargan
- Verifica que los archivos CSS estén en la misma carpeta
- Asegúrate de usar rutas relativas en los `<link>`

---

## ✅ Checklist Final

Antes de desplegar:
- [ ] `index.html` es el archivo principal
- [ ] Todos los links usan rutas relativas (`./`)
- [ ] No hay errores en la consola del navegador
- [ ] LocalStorage funciona correctamente
- [ ] La app funciona en modo local primero
- [ ] Has probado crear, retomar y borrar exámenes
- [ ] Los estilos se cargan correctamente

---

## 🎉 ¡Felicitaciones!

Tu aplicación ahora está desplegada y disponible para todo el mundo.

**Comparte el enlace con:**
- Estudiantes
- Profesores
- Colegas

**¡Disfruta de tu Sistema de Exámenes en la nube! 🚀**
