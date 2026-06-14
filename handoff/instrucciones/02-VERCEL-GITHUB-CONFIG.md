# SETUP VERCEL + GITHUB
## Para primera vez o si necesitas reconectar

**Aplica si:** Aún no tienes el repo vinculado entre GitHub y Vercel  
**Tiempo:** 10-15 minutos  
**Requiere:** Cuenta GitHub + Cuenta Vercel  

---

## PASO 1: Verificar que el repo existe en GitHub

### 1.1 Ve a GitHub

```
https://github.com/estebanparedes4/mecanicaparaquilpue
```

Si la página muestra **404 — No encontrado**, el repo aún no está en GitHub.

### 1.2 Si el repo no existe, créalo:

1. Ve a https://github.com/new
2. **Repository name:** `mecanicaparaquilpue`
3. **Visibility:** Private (solo tú y colaboradores)
4. **Initialize with:** Add a README file
5. Clic en **Create repository**

---

## PASO 2: Subir el código a GitHub

Si es la primera vez y tienes el repo local sin conectar a GitHub:

### 2.1 En terminal, en la carpeta del proyecto:

```bash
cd ~/tu-ruta/mecanicaparaquilpue

# Si ya tiene git pero sin remote
git remote add origin https://github.com/estebanparedes4/mecanicaparaquilpue.git

# O si quieres cambiar el remote existente
git remote set-url origin https://github.com/estebanparedes4/mecanicaparaquilpue.git

# Ver que está conectado
git remote -v
# Debería mostrar: origin https://github.com/estebanparedes4/mecanicaparaquilpue.git
```

### 2.2 Sube los cambios:

```bash
git push -u origin main
# Si trabajas en otra rama, sube esa rama:
git push -u origin tu-rama
```

---

## PASO 3: Conectar GitHub a Vercel

### 3.1 Ve a Vercel Dashboard

```
https://vercel.com/dashboard
```

Inicia sesión con tu cuenta (si no tienes, crea una en vercel.com).

### 3.2 Haz clic en **"Add new project"**

![](diagrama-vercel-add-project.png)

### 3.3 Selecciona **"Import Git Repository"**

Se mostrará una lista de tus repos GitHub.

### 3.4 Busca y haz clic en `mecanicaparaquilpue`

Si no aparece en la lista:
- Haz clic en **"Configure GitHub App"**
- Autoriza a Vercel a acceder a tus repos
- Vuelve a la lista

### 3.5 Vercel te pedirá configuración del proyecto

**Framework Preset:** React (debería detectarse automáticamente)

**Root Directory:** ./ (carpeta raíz)

**Environment Variables:** (déjalo vacío por ahora)

### 3.6 Haz clic en **"Deploy"**

Vercel comenzará a hacer build automáticamente. Espera 2-3 minutos.

---

## PASO 4: Verificar que el deploy fue exitoso

### 4.1 En el dashboard de Vercel:

Debería mostrar un estado **"Ready"** o **"Success"**.

Si sale **"Build failed"**, revisa los logs (pestaña "Logs") para ver qué falló.

### 4.2 Se te asignará una URL:

```
https://mecanicaparaquilpue.vercel.app
```

O una URL de preview si trabajas en rama.

### 4.3 Haz clic para abrir el sitio

Debería cargar tu portal. ¡Está vivo!

---

## PASO 5: Configurar redeploy automático

Esto es **automático** si vinculas correctamente GitHub + Vercel.

**Verificar:**
1. Ve a proyecto en Vercel dashboard
2. Pestaña **"Settings"**
3. Busca **"Git"** → **"Production Branch"**
4. Debería mostrar: `main` (o la rama que uses)

**Resultado:**
- Cada vez que hagas `git push origin main`
- Vercel detecta cambios automáticamente
- Hace build y deploy en 2-3 minutos
- El sitio se actualiza sin intervención

---

## ¿PROBLEMAS?

### "Build failed" en Vercel

**Causa común:** Falta archivo `package.json` o está mal formado.

**Solución:**
```bash
# En tu carpeta raíz, verifica que existe
ls package.json

# Si no existe, crea uno básico
npm init -y
```

### GitHub no se conecta a Vercel

**Solución:**
1. Ve a https://github.com/settings/apps/authorized
2. Autoriza "Vercel"
3. Intenta nuevo import en Vercel

### Vercel pide variables de entorno (ENV)

Para este proyecto (prototipo), déjalo en blanco. Si más adelante necesitas APIs, agrega:
- En Vercel dashboard → Settings → Environment Variables
- Agrega las que necesites (ej: API_URL=...)

---

## ÉXITO ✅

Si completaste todos los pasos:

```
✅ Repo en GitHub: github.com/estebanparedes4/mecanicaparaquilpue
✅ Vinculado a Vercel: mecanicaparaquilpue.vercel.app
✅ Redeploy automático funcionando
✅ Listo para hacer cambios y subir a producción
```

---

## PRÓXIMO PASO

Ahora que GitHub + Vercel están conectados:

1. Copia `shared.jsx` y `sections.jsx` actualizados (del paquete v4.0)
2. Reemplázalos en tu repo
3. `git add`, `git commit`, `git push`
4. Vercel redeploya automáticamente

Sigue la guía **01-DEPLOY-VERCEL-PASO-A-PASO.md** para los detalles.

---

**¿Preguntas?** Contacta a Esteban Paredes (estebanparedes@gmail.com)

