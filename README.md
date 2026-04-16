# AI Prompt Library

A full-stack web application for storing and managing AI image generation prompts.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 17 (standalone components, reactive forms) |
| Backend | Python 3.11 + Django 4.2 (plain views, no DRF) |
| Database | PostgreSQL 14 |
| Cache / Counter | Redis 7 |
| Containerization | Docker + Docker Compose |

---

## Features

- **Prompt List** — view all saved prompts with title, complexity badge, and date
- **Prompt Detail** — full content view with live Redis-backed view counter
- **Add Prompt** — reactive form with client-side and server-side validation
- **Complexity badges** — colour-coded Low / Medium / High indicators
- **Copy to clipboard** — one-click copy of prompt content
- **Redis view counter** — increments on every detail page load; persists while Redis is running

---

## Project Structure

```
ai-prompt-library/
├── backend/
│   ├── config/
│   │   ├── settings.py       # Django settings (PostgreSQL, Redis, CORS)
│   │   ├── urls.py           # Root URL config
│   │   └── wsgi.py
│   ├── prompts/
│   │   ├── models.py         # Prompt model (title, content, complexity, created_at)
│   │   ├── views.py          # GET /prompts/, POST /prompts/, GET /prompts/:id/
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── migrations/
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── entrypoint.sh         # Waits for DB + Redis, runs migrations, starts server
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── prompt-list/    # Lists all prompts in a card grid
│   │   │   │   ├── prompt-detail/  # Shows one prompt + live view count
│   │   │   │   └── add-prompt/     # Reactive form to create a prompt
│   │   │   ├── services/
│   │   │   │   └── prompt.service.ts  # Centralised HTTP calls
│   │   │   ├── app.component.*     # Shell with top nav
│   │   │   └── app-routing.module.ts
│   │   ├── styles.css          # Global design system (CSS variables, utilities)
│   │   ├── main.ts
│   │   └── index.html
│   ├── proxy.conf.json         # Dev proxy: /prompts → http://backend:8000
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── .env                        # Environment variables (copy and customise)
└── README.md
```

---

## How to Run Locally

### Prerequisites
- Docker Desktop (or Docker + Docker Compose v2)
- Git

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ai-prompt-library.git
cd ai-prompt-library

# 2. (Optional) Edit .env to change secrets / passwords
# The defaults work fine for local development

# 3. Build and start all services
docker-compose up --build

# 4. Open in browser
#    Frontend:  http://localhost:4200
#    Backend:   http://localhost:8000
#    Admin:     http://localhost:8000/admin  (create superuser below)
```

### Create a Django superuser (optional, for admin panel)

```bash
docker exec -it prompt_backend python manage.py createsuperuser
```

### Stop all services

```bash
docker-compose down
# To also remove the PostgreSQL volume (deletes all data):
docker-compose down -v
```

---

## API Endpoints

| Method | URL | Description |
|---|---|---|
| `GET` | `/prompts/` | List all prompts |
| `POST` | `/prompts/` | Create a new prompt |
| `GET` | `/prompts/:id/` | Get one prompt + increment Redis view counter |

### POST /prompts/ — Request body

```json
{
  "title": "Cyberpunk City at Night",
  "content": "A neon-drenched futuristic city at midnight, rain-soaked streets reflecting holographic billboards, flying cars in the distance, ultra-detailed, cinematic lighting",
  "complexity": 7
}
```

### GET /prompts/:id/ — Response

```json
{
  "id": 1,
  "title": "Cyberpunk City at Night",
  "content": "...",
  "complexity": 7,
  "created_at": "2024-11-01T10:30:00Z",
  "view_count": 5
}
```

### Validation rules (enforced on both frontend and backend)

| Field | Rule |
|---|---|
| `title` | Required, min 3 characters |
| `content` | Required, min 20 characters |
| `complexity` | Required, integer between 1 and 10 |

---

## Architectural Decisions

### Why plain Django views instead of DRF?
The assignment explicitly required Django without Django REST Framework. All endpoints use `JsonResponse` and `@csrf_exempt` with JSON body parsing via `json.loads(request.body)`.

### Why Redis for view counts?
View counts are write-heavy (every page load). Storing them in PostgreSQL would create unnecessary write pressure and locking. Redis `INCR` is atomic, O(1), and perfectly suited for counters. PostgreSQL remains the source of truth for prompt content; Redis is the source of truth for view counts.

### Why Angular standalone components?
Angular 17 encourages the standalone API over NgModules. This removes boilerplate (`AppModule`, `declarations`, etc.) and makes each component self-contained with explicit imports.

### Docker entrypoint wait strategy
The backend `entrypoint.sh` uses `netcat` to poll PostgreSQL and Redis before running migrations and starting the server, preventing race conditions during `docker-compose up --build`.

### CORS
`django-cors-headers` is configured with `CORS_ALLOW_ALL_ORIGINS = True` for development. In production this should be restricted to the frontend domain.

---

## Screenshots

> Add screenshots here after running the app.

---

## Bonus Features

- [ ] A. JWT / Session Authentication
- [ ] B. Tagging system with Many-to-Many
- [ ] C. Live deployment (Railway / Render)
