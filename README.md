# Mind-Bloom: Mindful Journaling with AI Affirmations

"Find joy in the simplicity of each moment."

Mind-Bloom is a mindfulness journaling application that combines personal reflection with AI-powered mood-based affirmations. The application helps users track their emotional well-being through daily journaling while providing meaningful, mood-appropriate affirmations to inspire positive thinking.

## Features

* *Secure User Authentication*: Register and login with JWT-based authentication
* *Daily Journaling*: Record your thoughts and feelings with date and mood tracking
* *Personalized Affirmations*: Receive mood-based affirmations that match your emotional state
* *Daily Quotes*: New inspirational quotes are collected and analyzed daily
* *Journal History*: Review past entries organized by date
* *Mood Details*: Collection of journal entries and affirmation for each mood
* *Responsive API*: Backend designed to support multiple client applications

## Technology Stack

* *Backend*: Node.js, TypeScript, Express.js
* *Database*: PostgreSQL with Prisma ORM
* *Authentication*: JWT (JSON Web Tokens)
* *External APIs*: OpenAI for quote generation and analysis
* *Testing*: Vitest for unit testing
* *CI/CD*: GitHub Actions for continuous integration and deployment
* *Containerization*: Docker
* *Hosting*: Frontend on Vercel, Backend on Google Cloud Run

## Project Requirements Met

### Core Requirements (C Level)
- *Web application basic form, reporting*
  - Frontend: HTML templates at src/views/ ([view template](src/views/index.handlebars))
  - Backend: Express.js API at src/app.ts
- *Data collection*
  - Quote collector: src/collect.ts ([view code](src/collect.ts))
- *Data analyzer*
  - Quote analyzer: src/analyze.ts ([view code](src/analyze.ts))
- *Unit tests*
  - Test files: src/**/*.test.ts ([example](src/lib/prisma.test.ts))
- *Data persistence*
  - Database schema: prisma/schema.prisma ([view schema](prisma/schema.prisma))
  - Database template: src/databaseSupport/databaseTemplate.ts ([view code](src/databaseSupport/databaseTemplate.ts))
- *REST collaboration*
  - API routes: src/routes/ ([auth routes](src/routes/authRoutes.ts), [journal routes](src/routes/journalRoutes.ts), [affirmation routes](src/routes/affirmationRoutes.ts))
- *Product environment*
  - Docker configuration: Dockerfile ([view code](Dockerfile))
  - Vercel configuration: vercel.json ([view code](vercel.json))

### Extended Requirements (B Level)
- *Integration tests*
  - API tests: src/routes/tests/ ([auth test](src/routes/tests/authRoutes.test.ts), [journal test](src/routes/tests/journalRoutes.test.ts))
- *Test Doubles (mocks, fakes, spies)*
  - Mocked modules: src/lib/prisma.test.ts (lines 4-88) ([view test](src/lib/prisma.test.ts))
  - Test mocking: src/handleHealth.test.ts (lines 16-27) ([view test](src/handleHealth.test.ts))
- *Continuous integration*
  - GitHub Actions workflow: .github/workflows/test-and-build.yml ([view workflow](.github/workflows/test-and-build.yml))
- *Production monitoring*
  - Health check endpoint: src/handleHealth.ts ([view code](src/handleHealth.ts))
  - Database connection testing: src/lib/prisma.ts (method: testDatabaseConnection, lines 31-68) ([view code](src/lib/prisma.ts))
  - Network monitoring: scripts/networkTest.ts ([view code](scripts/networkTest.ts))
- *Continuous delivery*
  - Automated deployment process triggered by code pushes to the repositories
  - Frontend: Repository connected directly to Vercel for automated deployments
  - Backend: Repository connected directly to Google Cloud Run for automated deployments
  - Deployment status visible in repository dashboards

### Extended Requirements (A Level) 
- *Acceptance tests*
   - simulate user behavior
   - ([view code](https://github.com/coloradocollective/s25-team-4-capstone/blob/production-monitoring-instrumenting/src/routes/tests/authRoutes.test.ts))
   - ([view code](https://github.com/coloradocollective/s25-team-4-capstone/blob/production-monitoring-instrumenting/src/routes/tests/journalRoutes.test.ts))
- *Event collaboration messaging*
   - The login/auth routes emit responses on journal/affirmation activities; real-time updates not used, but collaboration is managed via state
- *Continuous delivery*
   - Commit-triggered builds + vercel.json and Dockerfile present for automated deployment

### Comprehensive Testing Approach

Our project implements an extensive testing strategy using Vitest across multiple layers:

#### Core Component Tests
- `src/lib/prisma.test.ts`: Tests the Prisma database client with mocked database interactions
- `src/handleHealth.test.ts`: Tests health check endpoint with simulated database responses
- `src/handleIndex.test.ts`: Tests the index handler route functionality
- `src/appConfig.test.ts`: Tests application configuration and boot process

#### Web Support Tests
- `src/webSupport/appServer.test.ts`: Tests the Express server setup and request handling

#### API Route Tests
- `src/routes/tests/authRoutes.test.ts`: Tests authentication flows (register/login/verify)
- `src/routes/tests/journalRoutes.test.ts`: Tests journal entry creation and retrieval

#### Test Doubles Implementation
- Mocked Prisma client: Simulates database operations without database connection
- Mocked JWT functions: Tests authentication without actual token generation/verification
- Mocked bcrypt functions: Tests password hashing without actual cryptographic operations
- Mock database template: Tests database connectivity with predefined responses

---
## Getting Started

### Prerequisites

* Node.js v20 or higher
* PostgreSQL 17
* OpenAI API key for quote generation

### Installation

1. Clone the repository

```bash
git clone https://github.com/coloradocollective/s25-team-4-capstone.git
cd Mind-Bloom-Server
```

2. Install dependencies

```bash
npm install
```

3. Set up environment variables

```bash
cp .env.example .env
# Edit .env file with your database credentials and OpenAI API key
source .env
```

4. Set up the database

```bash
npm run migrate
npm run prisma:seed
```

5. Run tests to verify setup

```bash
npm run test
```

### Running the Application

1. Start the application server

```bash
npm run start
```

2. Navigate to localhost:8080 to access the application

### Collector and Analyzer

The data collector and analyzer to populate the database with quotes

```bash
npm run collect
npm run analyze
```

### Development Mode

For frontend development with hot-reloading:

```bash
cd frontend
npm run dev
```

## API Endpoints

### Authentication
* POST /api/auth/register - Register a new user
* POST /api/auth/login - Login and receive JWT token
* GET /api/auth/verify - Verify JWT token validity

### Journal
* POST /api/journal - Create a new journal entry
* GET /api/journal - Get all journal entries for the logged-in user
* GET /api/journal/:id - Get a specific journal entry by ID
* GET /api/journal/date/:date - Get entries for a specific date

### Affirmations
* GET /api/affirmation/today - Get today's affirmation for a specific mood
* GET /api/affirmations/:mood - Get all affirmations for a specific mood

### Health and Version
* GET /health - Check application health
* GET /api/version - Get API version information

## Docker Deployment

Build and run with Docker:

```bash
# Build container
npm run build
docker build -t mind-bloom .

# Run container
docker run --env-file .env.docker -p 8080:8080 mind-bloom
```

## Testing

Run tests with:

```bash
npm run test
```

Database connection tests:

```bash
npm run test:db
npm run test:postgres
npm run test:network
```

## Architecture

Mind-Bloom consists of three main components:

1. *Data Collector*: A background process that collects data from OpenAI's API
   - Implementation: src/collect.ts ([view code](src/collect.ts))
   - Shell script: bin/collect.sh ([view code](bin/collect.sh))

2. *Data Analyzer*: A process that analyzes collected quotes and categorizes them by mood
   - Implementation: src/analyze.ts ([view code](src/analyze.ts))
   - Shell script: bin/analyze.sh ([view code](bin/analyze.sh))

3. *Web Application*: The Express.js API serving journal entries and affirmations
   - Main application: src/app.ts ([view code](src/app.ts))
   - App configuration: src/appConfig.ts ([view code](src/appConfig.ts))

## Daily Quote Collection

Mind-Bloom automatically collects and analyzes new quotes daily using a Google Cloud Run's Job Scheduler. This ensures that users always have fresh, inspiring content.

- Scheduler script: bin/daily-quotes.sh ([view code](bin/daily-quotes.sh))
- GitHub workflow: .github/workflows/test-and-build.yml ([view workflow](.github/workflows/test-and-build.yml))

## Database Schema

The application uses three main models:

- *User*: Authentication and user profile information
  - Schema definition: prisma/schema.prisma (lines 9-19) ([view schema](prisma/schema.prisma))
  - Migration: databases/migrations/20250401050751_Users-Table.js ([view migration](databases/migrations/20250401050751_Users-Table.js))

- *Affirmation*: Mood-based affirmations categorized by emotional states
  - Schema definition: prisma/schema.prisma (lines 21-29) ([view schema](prisma/schema.prisma))
  - Seed data: prisma/seed.ts ([view seed data](prisma/seed.ts))
  - Migration: databases/migrations/20250402054236_Journal-Affirmation Quotes.js

- *JournalEntry*: User journal entries with content, mood, and associated affirmations
  - Schema definition: prisma/schema.prisma (lines 31-44) ([view schema](prisma/schema.prisma))
  - Migration: databases/migrations/20250402054236_Journal-Affirmation Quotes.js



## Deployment

Mind-Bloom uses a platform-based continuous delivery approach:

- **Frontend**: 
  - Repository: [https://github.com/Meghan31/frontend-mindbloom](https://github.com/Meghan31/frontend-mindbloom)
  - Deployment: Connected directly to Vercel platform
  - Process: Changes pushed to the repository automatically trigger deployment

- **Backend**: 
  - Repository: [https://github.com/Meghan31/Mind-Bloom-Server](https://github.com/Meghan31/Mind-Bloom-Server)
  - Deployment: Connected directly to Google Cloud Run
  - Process: Changes pushed to the repository automatically trigger deployment

This approach streamlines the deployment process by leveraging the native integration capabilities of the hosting platforms, eliminating the need for custom deployment scripts.

Mind-Bloom: Nurturing your mental wellness journey, one journal entry at a time.