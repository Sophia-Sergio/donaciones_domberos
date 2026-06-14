# DOCUMENTO DE REQUERIMIENTOS PARA COTIZACIÓN
## Portal de Donaciones "Quilpué Responde" — Campaña Carro Escala Mecánica
**Cuerpo de Bomberos de Quilpué · Junio 2026**

---

## 1. Antecedentes y objetivo

El Cuerpo de Bomberos de Quilpué impulsa una campaña pública de recaudación para la adquisición de un carro escala mecánica (plataforma aérea telescópica), con una **meta de $800.000.000 CLP**. El portal web es el canal central de donación, transparencia y difusión de la campaña, dirigido a tres audiencias: personas naturales, condominios/comunidades y empresas.

Existe un **prototipo funcional completo** del front-end (React, SPA) disponible en https://mecanicaparaquilpue.vercel.app, cuyo código fuente comentado se incluye en este paquete (carpeta `02-codigo-fuente`). Se solicita cotizar la **implementación productiva** del portal: migración del front-end a stack productivo e integración real de pagos, backend, notificaciones y administración.

## 2. Alcance general

Sitio de una sola página (SPA) con scroll vertical y navegación por anclas, responsive, optimizado para conversión a donación. Donación mínima: $5.000 CLP, sin tope máximo. Marco legal aplicable: Ley 21.440 (donaciones con beneficio tributario), Ley 19.885, Ley 21.719 (protección de datos personales).

## 3. Mapa del sitio

| # | Sección | Contenido y función |
|---|---|---|
| 1 | TopBar | Navegación fija por anclas + CTA permanente de donación |
| 2 | Hero | Titular "Con tu aporte llegaremos más alto", escena animada interactiva (ver sección 6), barra de progreso, 2 CTAs |
| 3 | Sabías Que | Cifras de impacto: años sin escala mecánica, alcance proyectado, 294.000+ personas de la Provincia de Marga Marga sin cobertura aérea local |
| 4 | Cómo Donar | Widget de donación + medios de pago + bloque de transparencia (feed auditado por Junta Nacional de Bomberos, cuenta exclusiva, boleta/certificado, aporte mensual recurrente) |
| 5 | Feed En Vivo | Donaciones en tiempo real: nombre o anónimo, monto, antigüedad + ticker |
| 6 | Niveles de Reconocimiento | Persona (feed, boleta de honor, certificado digital) · Condominio (capacitación en autocuidado, plaqueta, visita guiada, ticker) · Empresa (certificado Ley 21.440, logo en sitio, auditoría de seguridad, charlas) |
| 7 | Kit Compartir | Mensajes predefinidos para RRSS, botón "Copiar mensaje + enlace", piezas gráficas descargables |
| 8 | FAQ | ~25 preguntas en 5 categorías: necesidad, equipo, cómo donar, medios de pago, sobre Bomberos de Quilpué |
| 9 | Footer | Términos y condiciones, política de privacidad, seguridad de pagos, contacto (132 · www.bomberosquilpue.cl · donaciones@bomberosquilpue.cl) |

Diagramas editables: tablero FigJam (mapa del sitio, flujo de donación y mecánica del hero):
https://www.figma.com/board/NGP8KLb6yx4uC17DOVmTol/

## 4. User journey principal (donante persona)

Llegada al Hero con avance de meta visible → persuasión con cifras ("Sabías Que") → widget de donación: monto, nombre u opción de anonimato ("Anónimo" / "Un quilpueíno") → selección de medio de pago → pago → email de confirmación inmediato con monto, fecha y avance de la meta → aparición en el feed en vivo → invitación a compartir en RRSS.

**Journeys secundarios:** (a) Condominio: igual al principal + acceso a beneficios comunitarios; (b) Empresa: vía Ley 21.440 con certificado SII en 24 h y logo en el sitio; (c) Donante recurrente: aporte mensual vía Webpay; (d) Visitante escéptico: Hero → FAQ → transparencia → donación.

## 5. Flujo de donación — tres vías diferenciadas

**Vía 1 — Inmediata (online):** débito RedCompra, crédito (Visa/Mastercard/Amex), prepago (MACH, FAN, Cuenta RUT), Mercado Pago → pasarela (Webpay Plus / Flow / MP) → si el pago es aprobado, registro automático y publicación en el feed en menos de 1 minuto. Si es rechazado, no se efectúa cargo y se permite reintento.

**Vía 2 — Transferencia bancaria:** el portal entrega los datos de la cuenta corriente exclusiva → el donante transfiere y envía comprobante a donaciones@bomberosquilpue.cl → conciliación dentro de 24 h hábiles → registro y publicación en el feed.

**Vía 3 — Empresas Ley 21.440:** captura de datos tributarios → validación de la donación → registro → emisión de certificado de donación para el SII dentro de las 24 h siguientes.

**Comprobantes a la salida (todos por email, con agradecimiento):** boleta de honor para personas · certificado SII Ley 21.440 para empresas · certificado de aporte digital para todos los donantes al cierre de la campaña.

**Reglas transversales:** 0% de comisión al donante (la campaña absorbe las comisiones de pasarela) · todos los fondos ingresan a una cuenta corriente exclusiva y trazable · cada movimiento queda registrado y auditado.

## 6. Mecánica visual del Hero (requisito de producto, no decorativo)

Un edificio representa la meta. Una escala de monedas apiladas crece desde el suelo hacia el piso requerido, con un bombero ascendiendo por ella.

1. Cada donación registrada dispara un evento en tiempo real hacia la escena (websocket/push o polling, a propuesta del proveedor)
2. El monto se traduce en tramos: se anima una o más monedas cayendo sobre la pila
3. La altura de la pila es proporcional al avance: **$800.000.000 = piso requerido del edificio**. La correspondencia es figurativa (no una moneda por peso), pero la proporción debe ser verificable contra el contador y la barra de progreso, actualizados por el mismo evento
4. El bombero asciende acompañando el crecimiento de la pila

**Estado de victoria (meta alcanzada):** el bombero llega a la ventana, detrás del edificio se despliegan fuegos artificiales y aparece el mensaje: **"¡Lo Logramos!"** — *"Gracias a tu Aporte, los Bomberos de Quilpué ahora pueden llegar más alto"*. Este estado es **persistente**: todo visitante posterior ve la escena en victoria. El evento de cruce se dispara una sola vez.

**Comportamiento post-meta:** el CTA principal cambia a **"Quiero Donar"**. Los aportes posteriores ingresan a la **misma cuenta corriente** pero se registran con etiqueta **"fuera de campaña"**: no suman al contador de meta ni alteran la escena de victoria, y quedan diferenciados en la contabilidad y en el panel de administración.

Referencia de implementación: la animación está prototipada en `02-codigo-fuente/scene.jsx`.

## 7. Requerimientos funcionales

| Código | Requerimiento |
|---|---|
| RF-01 | Front-end SPA responsive con las 9 secciones descritas, basado en el prototipo de referencia |
| RF-02 | Integración de pasarela de pagos: Webpay Plus y/o Flow + Mercado Pago, con manejo de aprobación/rechazo sin cargo |
| RF-03 | Módulo de donación recurrente mensual (suscripción vía Webpay) |
| RF-04 | Backend con registro de donaciones: monto, fecha, identidad u anonimato, vía de ingreso, etiqueta campaña/fuera de campaña |
| RF-05 | Feed de donaciones en tiempo real (<1 min para pagos online) + ticker |
| RF-06 | Bandeja de conciliación de transferencias bancarias con flujo de validación en 24 h hábiles |
| RF-07 | Emails transaccionales: confirmación inmediata, boleta de honor, agradecimientos |
| RF-08 | Generación y envío de certificado de donación Ley 21.440 (SII) para empresas en 24 h |
| RF-09 | Generación masiva de certificado de aporte digital al cierre de campaña |
| RF-10 | Escena animada del Hero vinculada al registro en tiempo real, con estado de victoria persistente y modo post-meta (sección 6) |
| RF-11 | Panel de administración: gestión de donaciones, conciliación, moderación del feed, exportación contable, control del estado de campaña |
| RF-12 | Kit Compartir con copia de mensaje + enlace y descarga de piezas |
| RF-13 | Cumplimiento Ley 21.719: consentimiento, política de privacidad, manejo seguro de datos personales |
| RF-14 | Páginas legales: términos y condiciones, uso del portal, privacidad, seguridad de pagos (textos los provee el mandante) |

## 8. Estado del prototipo vs. alcance a cotizar

| Componente | Prototipo | A implementar |
|---|---|---|
| Front-end completo (9 secciones, animaciones) | Construido en React | Migración a stack productivo (a propuesta del proveedor) |
| Pasarela de pagos | Simulada (solo UI) | Integración real + recurrencia |
| Feed en vivo | Simulado con datos demo | Backend + BD + tiempo real |
| Emails y certificados | Solo descritos | Servicio transaccional + generación documental |
| Conciliación de transferencias | Solo descrita | Bandeja operativa |
| Panel de administración | No existe | Desarrollo completo |
| Contenidos legales | Enlaces sin contenido | Maquetación (textos del mandante) |

## 9. Materiales de referencia incluidos en este paquete

1. Prototipo funcional en línea: https://mecanicaparaquilpue.vercel.app
2. Código fuente comentado del prototipo: carpeta `02-codigo-fuente/` (app.jsx, sections.jsx, shared.jsx, scene.jsx, tweaks-panel.jsx + HTML de deploy autocontenido)
3. Tablero FigJam con tres diagramas: https://www.figma.com/board/NGP8KLb6yx4uC17DOVmTol/

## 10. Definiciones pendientes del mandante

1. Medio de pago de la vía Ley 21.440: solo transferencia o también pasarela
2. Alcance del certificado de aporte de cierre: todos los donantes o desde cierto monto
3. Textos legales definitivos (términos, privacidad)

## 11. Contenido esperado de la cotización

Se solicita que la propuesta incluya: desglose de valor por requerimiento funcional (RF-01 a RF-14), stack tecnológico propuesto, plazos por etapa con carta Gantt, supuestos y exclusiones, costos de operación mensual (hosting, pasarela, emails), garantía post-lanzamiento y costo de mantención. Se valorará experiencia previa con Webpay/Transbank y proyectos con tiempo real.

---
*Contacto del mandante: Esteban Paredes Navarrete — Inspector de Planificación, Cuerpo de Bomberos de Quilpué.*
