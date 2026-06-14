# REQUERIMIENTOS CONSOLIDADOS — Portal de Donaciones "Quilpué Responde"
## Cuerpo de Bomberos de Quilpué · Campaña Carro Escala Mecánica

**Fecha de consolidación:** 14 de junio de 2026
**Stack objetivo:** Ruby on Rails (monolito) con componentes React en el front-end
**Meta de campaña:** $800.000.000 CLP

---

## 0. Fuentes y reglas de precedencia

Este documento consolida tres fuentes. Ante conflicto, se aplica el siguiente orden:

| Prioridad | Fuente | Rol |
|---|---|---|
| 1 (mayor) | `CAMBIOS-REALIZADOS.md` (v4.0) | Reemplaza lo que toca de los requerimientos |
| 2 | `01-REQUERIMIENTOS-COTIZACION.md` | Columna vertebral de requerimientos funcionales (RF-01…RF-14) |
| 3 | Google Doc "Especificación Técnica v3.0 FINAL" | Aporta detalle operativo no presente en (2) |

Las discrepancias directas entre fuentes se listan en la **Sección 9 (Decisiones pendientes)** y quedan marcadas con ⚠️ en el cuerpo.

---

## 1. Resumen del proyecto

Portal web de donaciones para financiar la adquisición de un carro escala mecánica (plataforma aérea telescópica), con meta pública de **$800.000.000 CLP**. Sitio de una sola página (SPA) con scroll vertical y navegación por anclas, responsive, optimizado para conversión.

Dirigido a tres audiencias: **personas naturales**, **condominios/comunidades** y **empresas** (Ley 21.440).

Existe un **prototipo React funcional** (`https://mecanicaparaquilpue.vercel.app`, código en `02-codigo-fuente/`). El alcance es llevarlo a producción: front-end productivo + integración real de pagos, backend, notificaciones y administración.

**Marco legal:** Ley 21.440 (donaciones con beneficio tributario), Ley 19.885, Ley 21.719 (protección de datos personales).

---

## 2. Requerimientos funcionales (FOCO DE ESTE DOCUMENTO)

Se conservan los códigos RF-01…RF-14 del documento de cotización y se agregan RF-15…RF-20 para funcionalidad presente solo en la Especificación Técnica.

### 2.1 Front-end y experiencia

| Código | Requerimiento | Origen | Notas para Rails + React |
|---|---|---|---|
| **RF-01** | Front-end SPA responsive con las 9 secciones (TopBar, Hero, Sabías Que, Cómo Donar, Feed En Vivo, Niveles de Reconocimiento, Kit Compartir, FAQ, Footer), basado en el prototipo de referencia. | Req. | Componentes React montados sobre vistas Rails. Responsive verificado en iPhone 12 + Android. |
| **RF-10** | Escena animada del Hero (edificio + escala de monedas + bombero ascendente) vinculada al registro en tiempo real, con **estado de victoria persistente** y **modo post-meta**. Ver Sección 3. | Req. + Spec | Eventos en tiempo real vía **ActionCable** (WebSocket). Animación ya prototipada en `02-codigo-fuente/scene.jsx`. |
| **RF-12** | Kit Compartir: copiar mensaje + enlace para RRSS, descarga de piezas gráficas. | Req. | Estático/React; sin backend salvo tracking opcional. |

### 2.2 Donaciones — tres vías diferenciadas

| Código | Requerimiento | Origen | Notas |
|---|---|---|---|
| **RF-02** | **Vía 1 — Inmediata (online):** débito RedCompra, crédito (Visa/Mastercard/Amex), prepago (MACH, FAN, Cuenta RUT) y Mercado Pago, a través de pasarela **Webpay Plus y/o Flow + Mercado Pago**. Manejo de aprobado / rechazado (sin cargo, con reintento) / pendiente (pantalla de espera). | Req. + Spec | ⚠️ Pasarela: Req. indica Webpay/Flow+MP; Spec habla solo de MP. Se adopta Webpay+Flow+MP. Gem `transbank-sdk` para Webpay. |
| **RF-06** | **Vía 2 — Transferencia bancaria:** el portal entrega datos de la cuenta corriente exclusiva → donante transfiere y envía comprobante a `donaciones@bomberosquilpue.cl` → CBQ concilia (carga Excel en panel) → registro y publicación en feed. | Req. + Spec | ⚠️ Plazo de conciliación: Req. **24 h hábiles** vs Spec **72 h hábiles**. Contador automático desde validación. |
| **RF-08** | **Vía 3 — Empresas Ley 21.440:** captura de datos tributarios → validación → emisión de **certificado de donación SII** (PDF con folio único) dentro de 24 h. Sin límite de monto. | Req. + Spec | PDF generado por job; folio único + firma digital (ver RF-13/seguridad). |
| **RF-15** | **Multi-donaciones:** una misma persona/empresa puede donar N veces; cada aporte se registra de forma independiente con número secuencial. | Spec | BD debe rastrear `donor_id` + `donation_number` secuencial. |

**Reglas transversales de donación:**
- Monto **mínimo $3.000 CLP** (presets: $3.000, $5.000, $10.000, $25.000, $50.000, $100.000, $500.000). — *CAMBIOS v4.0 reemplaza el mínimo anterior de $5.000.*
- **Sin tope máximo** de plataforma (Req.). ⚠️ La Spec menciona tope de $5.000.000 por transacción en MP; aplican los límites propios de cada pasarela.
- **0% de comisión al donante** (la campaña absorbe comisiones de pasarela).
- Todos los fondos ingresan a **una cuenta corriente exclusiva y trazable**; cada movimiento queda registrado y auditado.
- Identidad: nombre real u **opción de anonimato** ("Anónimo" / "Un quilpueíno").

### 2.3 Feed, registro y comprobantes

| Código | Requerimiento | Origen | Notas |
|---|---|---|---|
| **RF-04** | Backend de registro de donaciones: monto, fecha, identidad u anonimato, vía de ingreso, etiqueta **campaña / fuera de campaña**. | Req. | Modelo `Donation` en Rails + PostgreSQL. |
| **RF-05** | **Feed de donaciones en tiempo real** + ticker. Pagos online publican en feed en **< 1 min**. | Req. + Spec | ⚠️ Spec indica 2 min; Req. < 1 min. Vía ActionCable. |
| **RF-07** | Emails transaccionales: confirmación inmediata (monto, fecha, avance de meta), boleta de honor, agradecimientos. **4 plantillas** mínimas: MP, transferencia, empresa, multi-donante. Entrega ≤ 5 min. | Req. + Spec | ActionMailer + SendGrid o AWS SES. Envío asíncrono por job. |
| **RF-09** | Generación masiva de **certificado de aporte digital** al cierre de campaña para los donantes. | Req. | Job batch de generación + envío. Alcance (todos o desde cierto monto) → pendiente mandante. |

### 2.4 Administración

| Código | Requerimiento | Origen | Notas |
|---|---|---|---|
| **RF-11** | **Panel de administración** con: gestión de donaciones, conciliación de transferencias (carga Excel + contador de plazo), moderación del feed, exportación contable, control del estado de campaña. | Req. + Spec | Detalle ampliado abajo. |
| **RF-16** | **Dashboard administrativo:** total recaudado $, % de meta, # donantes por tipo de vía. | Spec | |
| **RF-17** | **Carga de Excel** para conciliación automática de transferencias; **descarga de reportes** Excel (incluyendo multi-donaciones). | Spec | Importación/exportación XLSX (gem `caxlsx` / `roo`). |
| **RF-18** | **Gestión de FAQs** editable por CBQ (CBQ crea/edita contenido). | Spec | CRUD en panel admin. |
| **RF-19** | **Auditoría:** logs de acceso y de acciones administrativas; **historial por donante** (listar donantes + ver historial individual). | Spec | |

### 2.5 Integraciones (RF-20)

| Código | Requerimiento | Origen | Notas |
|---|---|---|---|
| **RF-20** | Integraciones externas: **Mercado Pago** (webhook + sandbox con 20+ transacciones de prueba), **Google Data Studio / Looker Studio** (dashboard automático actualizado ≤ 2 h), **Meta Ads Pixel** (eventos: Lead, checkout iniciado, compra). | Spec | Webhooks entrantes manejados por controladores Rails dedicados; sincronizaciones por cron jobs. El **chatbot** queda **fuera de alcance** (ver Sección 11). |

### 2.6 Cumplimiento y legal

| Código | Requerimiento | Origen | Notas |
|---|---|---|---|
| **RF-13** | Cumplimiento **Ley 21.719**: consentimiento, política de privacidad, manejo seguro de datos personales, derecho de olvido. | Req. + Spec | |
| **RF-14** | Páginas legales: términos y condiciones, uso del portal, privacidad, seguridad de pagos (textos los provee el mandante). | Req. | |

---

## 3. Mecánica visual del Hero (requisito de producto, no decorativo)

Un edificio representa la meta. Una escala de monedas apiladas crece desde el suelo hacia el piso requerido, con un bombero ascendiendo.

1. Cada donación registrada dispara un **evento en tiempo real** hacia la escena (ActionCable).
2. El monto se traduce en tramos: se anima una o más monedas cayendo sobre la pila (cada donación = al menos 1 moneda).
3. La altura de la pila es **proporcional al avance**: $800.000.000 = piso requerido. Correspondencia figurativa (no una moneda por peso), pero la proporción debe ser **verificable** contra el contador y la barra de progreso, actualizados por el mismo evento.
4. El bombero asciende según el % de meta (hitos visuales 25%, 50%, 75%, 100%).

**Estado de victoria (meta alcanzada):** el bombero llega a la ventana/balcón superior, se despliegan fuegos artificiales y aparece el mensaje final. Estado **persistente**: todo visitante posterior ve la escena en victoria; el evento de cruce se dispara una sola vez.

⚠️ **Texto del mensaje de victoria — pendiente de decisión del mandante:**
- Req.: **"¡Lo Logramos!"** — *"Gracias a tu Aporte, los Bomberos de Quilpué ahora pueden llegar más alto"*
- Spec: **"¡Gracias a tu Aporte Quilpué Llega Más Alto!"**

**Comportamiento post-meta:** el CTA principal cambia a **"Quiero Donar"**. Los aportes posteriores ingresan a la **misma cuenta corriente** pero se registran con etiqueta **"fuera de campaña"**: no suman al contador ni alteran la escena de victoria, y quedan diferenciados en contabilidad y panel admin.

**Detalle visual (Spec):** edificio CBQ al centro, ~32 m de altura, colores azul marino + rojo CBQ; monedas apiladas en la base; efecto de sonido opcional.

Referencia de implementación: `02-codigo-fuente/scene.jsx`.

---

## 4. User journeys

**Principal (persona):** Hero con avance visible → cifras ("Sabías Que") → widget de donación (monto, nombre u anonimato) → medio de pago → pago → email de confirmación inmediato → aparición en feed → invitación a compartir.

**Secundarios:**
- **Condominio:** flujo principal + beneficios comunitarios (capacitación autocuidado, plaqueta, visita guiada).
- **Empresa:** Ley 21.440, certificado SII en 24 h, logo en el sitio.
- **Escéptico:** Hero → FAQ → transparencia → donación.

---

## 5. Casos de pago (Vía 1)

- **Aprobado** → registro automático → email → feed (< 1 min objetivo).
- **Rechazado** → mensaje claro al usuario, **sin cargo**, se permite reintento.
- **Pendiente** → pantalla de "esperando confirmación".
- Manejo de errores de pasarela claro para el usuario.
- Prueba en producción antes del **1 de julio de 2026**.

---

## 6. Stack técnico (reframe a Ruby on Rails + React monolito)

> La Especificación original proponía Node.js + Express; se reemplaza por el stack objetivo del equipo.

| Capa | Decisión |
|---|---|
| Backend | **Ruby on Rails** (monolito) |
| Front-end | **React** como componentes dentro del monolito (montados sobre vistas Rails; bundling vía esbuild/Vite o equivalente) |
| Base de datos | **PostgreSQL** |
| Tiempo real | **ActionCable** (WebSocket) para feed y escena del Hero |
| Jobs en background | **Sidekiq** o **GoodJob** (emails, certificados PDF, contadores de plazo, sincronizaciones) |
| Email transaccional | **SendGrid** o **AWS SES** vía ActionMailer |
| Pagos | **Transbank (Webpay Plus / Oneclick)**, **Flow**, **Mercado Pago** |
| Hosting | AWS / DigitalOcean / Render / Fly.io (con auto-scaling) |
| CDN | Cloudflare |
| PDF / Excel | Generación de certificados PDF + import/export XLSX (`caxlsx`, `roo`) |

**Datos clave de modelo:** `donor_id` + `donation_number` secuencial por donante (multi-donaciones); etiqueta `campaña / fuera de campaña`; vía de ingreso; estado de pago.

---

## 7. Ciberseguridad

- SSL automático, **HTTPS obligatorio**.
- **Ley 21.719:** privacidad, consentimiento, derecho de olvido.
- **Ley 21.440:** certificados con folio único y firma digital.
- Validación de input en backend y frontend; protección contra **SQL injection, XSS y CSRF**.

---

## 8. Criterios de aceptación (consolidados)

- [ ] 3 donaciones online (pasarela) exitosas
- [ ] 2 transferencias validadas vía carga Excel
- [ ] 1 certificado Ley 21.440 emitido
- [ ] Panel admin funcional (dashboard, conciliación, feed, reportes, FAQs, auditoría)
- [ ] Animación de monedas + bombero ascendente operativa
- [ ] Mensaje de victoria mostrado (texto final según decisión del mandante)
- [ ] Multi-donaciones funcionan (numeración secuencial por donante)
- [ ] Mínimo **$3.000** validado; 7 presets correctos
- [ ] Transferencias aparecen en feed tras validación (plazo según decisión)
- [ ] Feed se actualiza en tiempo real
- [ ] Emails en ≤ 5 min
- [ ] SSL válido + HTTPS
- [ ] Responsive verificado (iPhone 12 + Android)
- [ ] Data Studio actualizado ≤ 2 h
- [ ] Estado de victoria persistente + modo post-meta ("fuera de campaña")
- [ ] Documentación mínima (README)

---

## 9. Decisiones pendientes del mandante (conflictos y vacíos)

| # | Tema | Opciones / discrepancia | Recomendación |
|---|---|---|---|
| 1 | **Plazo conciliación transferencias** | 24 h hábiles (Req.) vs 72 h hábiles (Spec) | Definir uno; afecta el contador automático y el SLA visible al donante. |
| 2 | **Tiempo de publicación en feed (online)** | < 1 min (Req.) vs 2 min (Spec) | < 1 min es alcanzable con ActionCable; usar como objetivo, 2 min como límite aceptable. |
| 3 | **Pasarelas de pago** | Webpay+Flow+MP (Req.) vs solo MP (Spec) | Confirmar set definitivo; recomendado Webpay Plus + MP. |
| 4 | **Texto del mensaje de victoria** | Dos redacciones distintas (ver Sección 3) | Decisión del mandante. |
| 5 | **Tope máximo de donación** | Sin tope (Req.) vs $5.000.000 por transacción (Spec) | Sin tope de plataforma; respetar límites de cada pasarela. |
| 6 | **Medio de pago Ley 21.440** | Solo transferencia o también pasarela | Pendiente (Req. §10). |
| 7 | **Certificado de cierre** | Todos los donantes o desde cierto monto | Pendiente (Req. §10). |
| 8 | **Textos legales definitivos** | Términos, privacidad, seguridad | Los provee el mandante. |

---

## 10. Notas de mantención y presupuesto (referencia, no funcional)

> Se documentan para contexto; no forman parte del alcance funcional pero condicionan operación.

- **Desarrollo:** $2.000.000 CLP.
- **Mantención 24/7:** $500.000 CLP (5 meses, jul–nov), **costo independiente y separado** del desarrollo. Incluye soporte WhatsApp 24/7, backups cada 6 h, renovación SSL, parches (≤72 h), reportes diarios, monitoreo de errores (Sentry o similar), uptime monitoring, sincronización MP/Data Studio, mantención de cron jobs. **No incluye:** cambios de UX/diseño ni nuevas funcionalidades (son desarrollo adicional).
- **Plazo:** entrega **1 de julio de 2026** (indicado como no negociable).
- **Garantía:** 30 días de bug-fixing post-lanzamiento.
- **Código:** repositorio GitHub privado entregable a CBQ.

---

## 11. Fuera de alcance (Out of Scope)

Lo siguiente **no** forma parte del alcance funcional de este desarrollo:

- **Chatbot.** Mencionado en la Especificación Técnica (el proveedor "integra" y CBQ crea el contenido). Queda **fuera de alcance** de esta entrega: no se construye, configura ni integra. De requerirse, se cotiza como desarrollo adicional.
- **Donación recurrente mensual (suscripción).** Originalmente RF-03 (suscripción mensual vía Webpay Oneclick). Queda **fuera de alcance**: el portal solo procesa donaciones puntuales (única vez) por las tres vías de la Sección 2.2. De requerirse, se cotiza como desarrollo adicional.
- Cambios de UX/diseño posteriores a la entrega (corresponden a mantención evolutiva, no a este alcance).
- Nuevas funcionalidades no listadas en la Sección 2 (son desarrollo adicional).
- Provisión de los textos legales definitivos (términos, privacidad, seguridad): los entrega el mandante.

---

*Documento consolidado a partir de: Google Doc "Especificación Técnica v3.0 FINAL", `01-REQUERIMIENTOS-COTIZACION.md` y `CAMBIOS-REALIZADOS.md` (v4.0). Contacto mandante: Esteban Paredes Navarrete — Inspector de Planificación, CBQ.*
