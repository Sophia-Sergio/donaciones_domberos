# CAMBIOS REALIZADOS — PORTAL QUILPUÉ RESPONDE v4.0

**Fecha:** 13 de junio de 2026  
**Versión anterior:** v3.0 (mínimo $5.000)  
**Versión nueva:** v4.0 (mínimo $3.000, opciones $3.000 y $5.000)  

---

## Resumen de cambios

**Total:** 5 líneas modificadas en 2 archivos

| Archivo | Línea | Cambio | Razón |
|---------|-------|--------|-------|
| `shared.jsx` | 165 | PRESETS: `[5000, ...]` → `[3000, 5000, ...]` | Agregar $3.000 como opción mínima |
| `shared.jsx` | 525 | RANDOM_AMOUNTS: `[5000, ...]` → `[3000, 5000, ...]` | Incluir $3.000 en donaciones simuladas |
| `sections.jsx` | 488 | Tier "Vecino": "Desde $5.000" → "Desde $3.000" | Actualizar etiqueta de mínimo |
| `sections.jsx` | 800 | FAQ: "mínima es de $5.000" → "mínima es de $3.000" | Actualizar en pregunta "¿Cómo puedo donar?" |
| `sections.jsx` | 802 | FAQ: "$5.000 pesos" → "$3.000 pesos" | Actualizar en pregunta "¿Cuál es la donación mínima?" |

---

## Detalles por archivo

### 1. shared.jsx — Componentes compartidos

#### Línea 165: Array PRESETS (botones de monto rápido)

**Antes:**
```javascript
const PRESETS = [5000, 10000, 25000, 50000, 100000, 500000];
```

**Después:**
```javascript
const PRESETS = [3000, 5000, 10000, 25000, 50000, 100000, 500000];
```

**Impacto:** Los botones de monto rápido en el formulario de donación ahora muestran $3.000 como la primera opción, seguida de $5.000.

---

#### Línea 525: Array RANDOM_AMOUNTS (donaciones simuladas)

**Antes:**
```javascript
const RANDOM_AMOUNTS = [5000, 10000, 10000, 20000, 25000, 50000, 100000];
```

**Después:**
```javascript
const RANDOM_AMOUNTS = [3000, 5000, 10000, 10000, 20000, 25000, 50000, 100000];
```

**Impacto:** Las donaciones simuladas en vivo (para demo) ahora incluyen aportes de $3.000, haciendo el feed más realista y reflejando la nueva accesibilidad.

---

### 2. sections.jsx — Secciones del sitio

#### Línea 488: Tier "Vecino" (Niveles de Reconocimiento)

**Antes:**
```javascript
from: "Desde $5.000",
```

**Después:**
```javascript
from: "Desde $3.000",
```

**Impacto:** La sección "Niveles de Reconocimiento" ahora muestra que el nivel "Vecino" comienza en $3.000 (en lugar de $5.000).

---

#### Línea 800: FAQ — "¿Cómo puedo donar?"

**Antes:**
```
"Directamente en este portal con tarjeta de débito, crédito, prepago, Mercado Pago o transferencia bancaria. La donación mínima es de $5.000 pesos."
```

**Después:**
```
"Directamente en este portal con tarjeta de débito, crédito, prepago, Mercado Pago o transferencia bancaria. La donación mínima es de $3.000 pesos."
```

**Impacto:** La FAQ ahora refleja correctamente el mínimo de $3.000 en la pregunta sobre cómo donar.

---

#### Línea 802: FAQ — "¿Cuál es la donación mínima?"

**Antes:**
```
"$5.000 pesos. No hay tope máximo."
```

**Después:**
```
"$3.000 pesos. No hay tope máximo."
```

**Impacto:** La respuesta a la pregunta más directa sobre el mínimo ahora dice $3.000.

---

## Testing post-cambios

Puntos a verificar antes de deploy a producción:

- [ ] El formulario de donación muestra los 7 presets correctos: $3.000, $5.000, $10.000, $25.000, $50.000, $100.000, $500.000
- [ ] El campo de monto libre acepta valores >= $3.000 (validación mínimo)
- [ ] En el tier "Vecino" aparece "Desde $3.000"
- [ ] La FAQ pregunta/respuesta sobre mínimo dice $3.000 en ambos lugares
- [ ] El feed de donaciones simuladas incluye aportes de $3.000
- [ ] El cálculo de altura (`fmtHeight`) funciona correctamente para $3.000
- [ ] Responsive: los botones caben bien con 7 opciones (antes eran 6)

---

## Notas de implementación

1. **Sin cambios en backend:** Estos cambios son puramente frontend. No requieren cambios en API, BD ni lógica de validación de pagos (eso se configura en Webpay/Flow/MP directamente).

2. **Validación mínima:** El código ya tiene validación `disabled={finalAmount < 1000}` que permite cualquier monto >= $1.000. Con los nuevos PRESETS de $3.000+, es suficiente.

3. **Retrocompatibilidad:** No hay breaking changes. El código sigue siendo compatible con cualquier monto entre $1.000 y $5.000.000.000 CLP.

4. **Build:** Nada especial. Vercel redeploy automático desde GitHub.

