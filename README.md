# Weather Queue System

A full-stack TypeScript system demonstrating Redis-based job queuing, automated background scheduling, and weather data fetching with Next.js, PostgreSQL, and Docker.

## Architecture

The system consists of 5 containerized services:

1. **Next.js App** (`app`) - Frontend UI and API routes (port 3000)
2. **Worker** (`worker`) - Consumes jobs from Redis and fetches weather data
3. **Producer** (`producer`) - Automatically enqueues jobs every 60 seconds
4. **Redis** - Job queue
5. **PostgreSQL** - Weather data persistence

## Features

- **Dashboard** (`/`) - Manual job triggering and job history tracking
- **Weather Page** (`/weather`) - Displays current weather for 4 cities:
  - London
  - New York
  - Tokyo
  - Cairo
- **Automated Scheduling** - Producer enqueues jobs every 60 seconds
- **Type-Safe** - Full TypeScript implementation across all services
- **Dockerized** - Complete system runs with one command

## Quick Start

### Prerequisites

- Docker
- Docker Compose

### Running the System

```bash
docker compose up --build
```

The system will:
1. Start PostgreSQL and Redis
2. Initialize database tables automatically
3. Launch the Next.js app at http://localhost:3000
4. Start the worker to process jobs
5. Start the producer to enqueue jobs every 60 seconds

### Accessing the Application

- **Dashboard**: http://localhost:3000
  - View job statistics (total, manual, scheduled)
  - Manually trigger weather fetching jobs
  - Monitor real-time job history with auto-refresh
  
- **Weather Data**: http://localhost:3000/weather
  - View current weather for all cities in card format
  - See detailed weather table
  - Track last sync timestamp

## How It Works

### Job Flow

1. **Manual Trigger**: User clicks "Fetch Weather Now" → POST `/api/job` → Job added to Redis
2. **Automatic Trigger**: Producer adds job to Redis every 60 seconds
3. **Processing**: Worker consumes job → Fetches weather from Open-Meteo API → Upserts data to PostgreSQL
4. **Display**: Weather page shows latest data from database

### API Endpoints

- `POST /api/job` - Enqueue a new weather-fetching job
- `GET /api/weather` - Retrieve all weather data
- `GET /api/jobs` - Get recent job history

### Database Schema

**weather table**:
```sql
CREATE TABLE weather (
  city VARCHAR(100) PRIMARY KEY,
  temperature DECIMAL(5, 2),
  wind_speed DECIMAL(5, 2),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**job_history table**:
```sql
CREATE TABLE job_history (
  id SERIAL PRIMARY KEY,
  source VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Project Structure

```
.
├── app/                    # Next.js application
│   ├── src/
│   │   ├── app/           # Pages and API routes
│   │   └── lib/           # Shared utilities
│   ├── Dockerfile
│   └── package.json
├── worker/                 # Job consumer service
│   ├── src/
│   │   ├── index.ts       # Main worker loop
│   │   ├── weather.ts     # Weather API integration
│   │   └── db.ts          # Database operations
│   ├── Dockerfile
│   └── package.json
├── producer/               # Job scheduler service
│   ├── src/
│   │   └── index.ts       # Scheduled job enqueuing
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Container orchestration
└── README.md
```

## Environment Variables

All services use environment variables for configuration:

- `REDIS_URL` - Redis connection string
- `DATABASE_URL` - PostgreSQL connection string

These are automatically configured in `docker-compose.yml`.

## Development

### Stopping the System

```bash
docker compose down
```

### Viewing Logs

```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f worker
docker compose logs -f producer
docker compose logs -f app
```

### Rebuilding After Changes

```bash
docker compose up --build
```

## Weather Data Source

Weather data is fetched from the [Open-Meteo API](https://open-meteo.com/), a free weather API that requires no authentication.

Example API call:
```
https://api.open-meteo.com/v1/forecast?latitude=51.5072&longitude=-0.1276&current_weather=true
```

## Technologies

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **UI Components**: Custom components inspired by shadcn/ui
- **Backend**: Node.js, TypeScript
- **Queue**: Redis
- **Database**: PostgreSQL
- **Containerization**: Docker, Docker Compose
- **Weather API**: Open-Meteo (free, no auth required)

## UI Features

The dashboard includes:
- **Real-time metrics**: Total jobs, manual triggers, scheduled jobs
- **Job history table**: Auto-refreshes every 5 seconds
- **Visual badges**: Distinguish between manual and scheduled jobs
- **Weather cards**: Beautiful card layout for each city
- **Responsive design**: Works on desktop and mobile
- **Icons**: Lucide React icons for better UX

## Troubleshooting

### Containers won't start
```bash
# Clean up and restart
docker compose down -v
docker compose up --build
```

### Database connection errors
The healthcheck ensures PostgreSQL is ready before other services start. If you see connection errors, wait a few seconds for the database to initialize.

### Worker crashes
Check logs: `docker compose logs worker`

### No weather data showing
Wait for the first job to complete (happens automatically within 60 seconds, or click "Fetch Weather Now")

## License

MIT
