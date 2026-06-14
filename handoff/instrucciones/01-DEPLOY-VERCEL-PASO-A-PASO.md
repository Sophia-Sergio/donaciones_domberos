# GUÍA DE DEPLOY — PASO A PASO
## Portal Quilpué Responde v4.0 → Vercel

**Tiempo estimado:** 5-10 minutos  
**Requisitos:** GitHub + Vercel conectados, acceso al repo  
**Resultado:** Portal actualizado en vivo  

---

## PASO 1: Preparar los archivos

### 1.1 Clonar o actualizar el repo local

```bash
# Si no tienes el repo aún
git clone https://github.com/estebanparedes4/mecanicaparaquilpue.git
cd mecanicaparaquilpue

# Si ya lo tienes
cd ~/tu-ruta/mecanicaparaquilpue
git pull origin main
```

### 1.2 Actualizar los 2 archivos

Copia estos archivos del paquete a tu repo:

```
código-actualizado/shared.jsx → tu-repo/src/shared.jsx
código-actualizado/sections.jsx → tu-repo/src/sections.jsx
```

**Alternativa visual (Finder/Explorador):**
1. Abre carpeta `código-actualizado` en el paquete
2. Abre carpeta `src/` en tu repo local
3. Arrastra/suelta `shared.jsx` y `sections.jsx`

---

## PASO 2: Verificar cambios en Git

```bash
# Ver qué cambió
git status

# Debería mostrar:
#   modified:   src/shared.jsx
#   modified:   src/sections.jsx

# Ver diferencias
git diff src/shared.jsx
git diff src/sections.jsx

# Debería mostrar:
#   - const PRESETS = [5000, ...
#   + const PRESETS = [3000, 5000, ...
# Y los cambios en sections.jsx
```

---

## PASO 3: Hacer commit

```bash
# Agregar cambios al staging
git add src/shared.jsx src/sections.jsx

# Hacer commit con mensaje descriptivo
git commit -m "feat: actualizar donación mínima a \$3.000 CLP (v4.0)"

# Ver el commit
git log --oneline -1
```

**Mensaje de commit sugerido:**
```
feat: actualizar donación mínima a $3.000 CLP (v4.0)

- PRESETS: agregar $3.000 como opción mínima
- RANDOM_AMOUNTS: incluir $3.000 en simulaciones
- FAQ: actualizar texto mínimo en 2 lugares
- Tier Vecino: "Desde $3.000"
```

---

## PASO 4: Subir a GitHub

```bash
# Push a main
git push origin main

# O si trabajas en rama de feature
git push origin tu-rama
git pull request en GitHub (opcional)
```

**Resultado esperado:**
```
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 8 threads
...
To github.com:estebanparedes4/mecanicaparaquilpue.git
   a1b2c3d..e5f6g7h  main -> main
```

---

## PASO 5: Vercel redeploy automático

**Espera 2-3 minutos** → Vercel detecta cambios en GitHub y redeploya automáticamente.

### Ver progreso en Vercel Dashboard:

1. Ve a https://vercel.com/dashboard
2. Busca proyecto `mecanicaparaquilpue`
3. Haz clic para ver deployments
4. Debería mostrar un nuevo deployment en estado "Running" o "Ready"

### Logs detallados:

En el deployment activo, entra a la pestaña **Logs** para ver:
```
✓ Build succeeded
✓ Preview URL ready
✓ Production URL ready
```

---

## PASO 6: Verificar en vivo

### 6.1 URL a verificar

```
https://mecanicaparaquilpue.vercel.app
```

### 6.2 Checklist de verificación

Abre el sitio y verifica:

- [ ] **Formulario de donación:** 
  - Los 7 botones muestran: $3K, $5K, $10K, $25K, $50K, $100K, $500K
  - Orden correcto (3K primero)

- [ ] **Monto libre:** 
  - Aceptas valores >= $3.000
  - Se calcula altura correctamente

- [ ] **FAQ:**
  - "¿Cómo puedo donar?" → menciona "$3.000 pesos"
  - "¿Cuál es la donación mínima?" → "$ 3.000 pesos"

- [ ] **Tier Vecino (Niveles de Reconocimiento):**
  - Dice "Desde $3.000" (no $5.000)

- [ ] **Mobile responsive:**
  - Los 7 botones se ven bien en celular (no se solapan)

- [ ] **Feed en vivo:**
  - Incluye aportes de $3.000 en donaciones simuladas

---

## ¿PROBLEMAS?

### Vercel dice "Build failed"

**Causa:** Sintaxis error en los archivos.

**Solución:**
```bash
# Descarta los cambios
git reset --hard HEAD~1

# Copia los archivos de nuevo, más cuidadosamente
# Asegúrate de no añadir espacios extra o cambios no intencionados
```

### El sitio sigue mostrando la versión vieja

**Causa:** Caché del navegador o CDN.

**Solución:**
```
1. Hard refresh en el navegador: Cmd+Shift+R (Mac) o Ctrl+Shift+F5 (Windows/Linux)
2. Abre en pestaña privada/incógnita
3. Espera 5 minutos a que el CDN de Vercel se actualice
```

### Los cambios no aparecen en GitHub

**Verificación:**
```bash
git log --oneline -5
# Debería mostrarte tu commit al inicio

git remote -v
# Debería mostrar: origin https://github.com/estebanparedes4/mecanicaparaquilpue.git
```

---

## ÉXITO ✅

Si completaste todos los pasos:

1. ✅ El sitio en producción muestra **$3.000 como mínimo**
2. ✅ Los 7 presets están correctos
3. ✅ FAQ actualizada
4. ✅ Tier Vecino actualizado
5. ✅ Mobile responsive

**Anota la hora:** Deploy completado a las ___:___ del 13 de junio 2026

---

## DOCUMENTOS RELACIONADOS

- **CAMBIOS-REALIZADOS.md** — Detalle técnico de qué cambió
- **00-COMIENZA-AQUI.txt** — Resumen general
- **03-CHECKLIST-QA-POST-DEPLOY.md** — Lista de verificación completa

---

**¿Preguntas?** Contacta a Esteban Paredes (estebanparedes@gmail.com)

