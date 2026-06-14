# Quilpué Responde — Portal de Donaciones

Monolito Rails 8 (Ruby 3.4) que sirve un front-end React (vía Vite), respaldado
por PostgreSQL, para la campaña del Carro Escala Mecánica del Cuerpo de Bomberos
de Quilpué.

Esta es la **base** del proyecto: front-end portado desde el prototipo, API JSON
mínima de donaciones y feed en vivo por ActionCable. Los requerimientos de
producción (pasarelas de pago reales, emails, certificados SII, conciliación,
panel de administración) se abordan en sub-proyectos posteriores. Ver el diseño y
el plan en `docs/superpowers/`.

## Stack

- Ruby 3.4 / Rails 8.1
- PostgreSQL 16
- React 18 + Vite (`vite_rails`)
- ActionCable (feed/escena en tiempo real)
- RSpec + factory_bot

## Local development (Docker)

Requiere Docker + Docker Compose. El Ruby/Node del host no se usan: todo corre en
contenedores.

```bash
make setup   # construye imágenes, crea/migra/seedea las BD de dev y test
make up      # levanta la app en http://localhost:3000 (Rails) + :3036 (Vite HMR)
make specs   # corre la suite RSpec
make down    # detiene los contenedores
```

Otros targets: `make build`, `make logs`, `make console`, `make sh`, `make restart`.

> Nota: `make up` publica el puerto **3000**. Si otro servicio local ya lo ocupa,
> libéralo o ajusta el mapeo de puertos en `docker-compose.yml`.

## API

- `GET /api/campaign` — totales, progreso y estado de la campaña.
- `GET /api/donations` — feed de donaciones recientes.
- `POST /api/donations` — registra una donación (mínimo $3.000 CLP; sin pasarela
  de pago real en esta etapa). Emite un broadcast por `DonationsChannel`.
