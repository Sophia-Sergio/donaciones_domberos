# CHECKLIST QA — POST-DEPLOY
## Portal Quilpué Responde v4.0

**Fecha de deploy:** 13 de junio 2026  
**Versión:** 4.0 FINAL  
**URL a verificar:** https://mecanicaparaquilpue.vercel.app  
**Navegadores:** Chrome, Safari, Firefox (al menos uno)  
**Dispositivos:** Desktop + Mobile (al menos un teléfono)  

**Tiempo estimado:** 10 minutos  
**Tester:** ________________________  
**Hora de inicio:** ___:___ | **Hora de fin:** ___:___  

---

## CHECKLIST VISUAL

### 1. FORMULARIO DE DONACIÓN — Sección "Cómo Donar"

**[ ] 1.1** Los 7 botones de monto rápido aparecen en orden:
- [ ] $3.000 (primero)
- [ ] $5.000
- [ ] $10.000
- [ ] $25.000
- [ ] $50.000
- [ ] $100.000
- [ ] $500.000

**[ ] 1.2** Los botones son clickeables:
- [ ] Haz clic en $3.000 → se selecciona (resaltado)
- [ ] Haz clic en $5.000 → se selecciona
- [ ] Haz clic en $100.000 → se selecciona

**[ ] 1.3** Monto libre (campo custom):
- [ ] Campo de texto existe
- [ ] Aceptas escribir números
- [ ] Cuando escribes 3000 → se muestra como $3.000
- [ ] Cuando escribes 2500 → número válido

**[ ] 1.4** Equivalencia en altura:
- [ ] Para $3.000, muestra la altura correspondiente (~ X cm)
- [ ] Para $5.000, muestra altura mayor
- [ ] La altura es proporcional al monto

**[ ] 1.5** Botón "Continuar":
- [ ] Está habilitado cuando monto >= $3.000
- [ ] Está deshabilitado si monto < $1.000 (por si pone algo muy bajo)
- [ ] Dice "Continuar · $[MONTO]"

---

### 2. FAQ — Preguntas sobre donación mínima

Desplázate hacia abajo hasta la sección **FAQ**.

**[ ] 2.1** Pregunta: "¿Cómo puedo donar?"
- [ ] Aparece la pregunta
- [ ] La respuesta dice "...La donación **mínima es de $3.000 pesos**..."
  - [ ] Verificar que dice "$3.000" (NO "$5.000")

**[ ] 2.2** Pregunta: "¿Cuál es la donación mínima?"
- [ ] Aparece la pregunta
- [ ] La respuesta dice "**$3.000 pesos. No hay tope máximo.**"
  - [ ] Verificar que dice "$3.000" (NO "$5.000")

---

### 3. NIVELES DE RECONOCIMIENTO — Tier Vecino

Desplázate a la sección **Niveles de Reconocimiento**.

**[ ] 3.1** Tier "Vecino" (primer tier):
- [ ] Card aparece con título "Vecino"
- [ ] Texto dice "**Desde $3.000**" (NO "Desde $5.000")
- [ ] Los beneficios listados son:
  - [ ] "Tu aporte en el feed en vivo"
  - [ ] "Boleta de honor por email"
  - [ ] "Certificado digital al final de la campaña"

**[ ] 3.2** Otros tiers (Condominio, Empresa):
- [ ] Mostrar correctamente
- [ ] No haya cambios inesperados

---

### 4. FEED EN VIVO — Donaciones simuladas

Desplázate a la sección **En Vivo**.

**[ ] 4.1** Lista de donaciones incluye $3.000:
- [ ] Busca en la tabla de donaciones una fila con monto "$3.000"
  - [ ] Si no ves ninguna, espera 30 segundos a que llegue una nueva donación simulada
- [ ] Haz clic/scroll para ver si hay aportes de $3.000

**[ ] 4.2** Ticker en vivo (cinta que se desplaza):
- [ ] Muestra aportes incluyendo $3.000
- [ ] El ticker se desplaza suavemente

---

### 5. RESPONSIVE — Celular / Tablet

**[ ] 5.1** Abre el sitio en **teléfono** (o emula en DevTools: Cmd+Shift+I → Toggle Device Toolbar):

- [ ] Los 7 botones de monto se ven bien (no se solapan)
- [ ] Los botones son tocables (suficiente tamaño)
- [ ] El texto del formulario es legible
- [ ] No hay overflow horizontal (scroll innecesario)

**[ ] 5.2** Prueba en **tablet** (orientation landscape):
- [ ] El formulario responde bien
- [ ] Los botones se redistribuyen adecuadamente

---

### 6. NAVEGADORES Y CACHÉ

**Navega al sitio en:**

**[ ] 6.1** Chrome Desktop:
- [ ] Hard refresh: Cmd+Shift+R
- [ ] Verifica cambios aparecen

**[ ] 6.2** Safari (si aplica):
- [ ] Hard refresh: Cmd+Option+R
- [ ] Verifica cambios aparecen

**[ ] 6.3** Firefox (si aplica):
- [ ] Hard refresh: Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)
- [ ] Verifica cambios aparecen

---

### 7. VALIDACIÓN TÉCNICA

**[ ] 7.1** Abre DevTools (F12 / Cmd+Option+I):

**Pestaña "Console":**
- [ ] No hay errores rojos
- [ ] No hay advertencias

**Pestaña "Network":**
- [ ] Los archivos cargan sin 404
- [ ] Tiempo de carga < 3 segundos (métrica inicial)

**[ ] 7.2** Valida que no haya console errors:
```javascript
// En la consola, verifica:
window.PRESETS // Debería mostrar: [3000, 5000, 10000, ...]
window.RANDOM_AMOUNTS // Debería mostrar: [3000, 5000, 10000, ...]
```

---

## CHECKLIST DE INTEGRIDAD

Después de verificar todo visualmente, confirma:

**[ ] Código actualizado:**
- [ ] Los archivos shared.jsx y sections.jsx son versión v4.0
- [ ] Commit en GitHub contiene los 5 cambios
- [ ] Vercel deployment shows "Success"

**[ ] Sin breaking changes:**
- [ ] El resto del sitio funciona (Hero, Sabías Que, resto de FAQ, etc.)
- [ ] No hay funcionalidades rotas

**[ ] Performance:**
- [ ] El sitio carga rápido
- [ ] Animaciones son suaves
- [ ] Sin lag observable

---

## RESULTADO FINAL

Marca el estado:

### ✅ TODO OK — Listo para producción
Si **todos** los puntos están marcados: el deploy fue exitoso.

```
✅ Cambios visibles en el sitio
✅ Los 7 presets correctos
✅ FAQ actualizada (ambas preguntas)
✅ Tier Vecino: "Desde $3.000"
✅ Mobile responsive
✅ Sin errores en console
✅ Feed incluye $3.000
```

**Firma:** _______________________ | **Fecha:** _________________

---

### ⚠️ PROBLEMAS ENCONTRADOS — Escalada
Si encontraste algo mal:

**Problema:** _________________________________________________________________

**Paso a reproducir:** _________________________________________________________

**Solución:** __________________________________________________________________

**Próximo paso:**
- [ ] Contactar a Esteban Paredes
- [ ] Hacer rollback (git revert)
- [ ] Reintentar deploy

---

## DOCUMENTOS ASOCIADOS

- **CAMBIOS-REALIZADOS.md** — Qué cambios se hicieron exactamente
- **01-DEPLOY-VERCEL-PASO-A-PASO.md** — Cómo hacer el deploy
- **RESUMEN-EJECUTIVO.md** — Visión general para stakeholders

---

**¿Preguntas?** Contacta a **Esteban Paredes** (estebanparedes@gmail.com)

