# Car Marketplace - Backend

REST API built using Node.js, Express.js, and TypeScript.

The backend follows a modular layered architecture to maintain separation of concerns and improve maintainability.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- JSON-based repository
- CORS
- Helmet
- Express Rate Limit
- Jest
- Supertest

## Architecture

The application follows this request flow:

Client Request -> Routes -> Controller -> Service -. Repository -> JSON Data

## Application overview

We separate app.ts and server.ts to follow the separation of responsibilities principle.

They have two different jobs:
- app.ts – Configures the Express application: middleware, routes, error handling, etc.
- server.ts – Starts the HTTP server and makes it listen on a port.

Reason
Import app.ts into tests without starting a real server.
Other files can import the configured Express app.
Application configuration and server startup stay separate.

- RateLimit Middleware
To protect your API from excessive requests.

windowMs: Time window of 15 minutes
limit: Maximum 10 requests per client/ip in that window
message	Response when the limit is exceeded
standardHeaders: "draft-8" This tells express-rate-limit to include standardized rate-limiting headers in the HTTP response.
For example, the response may contain:
RateLimit-Policy: 100;w=900
RateLimit: "default";r=99;t=850

Meaning:
Header	Meaning
RateLimit-Policy	Defines the configured request limit and time window
RateLimit	Shows remaining requests and time until reset

10 = Maximum allowed requests.
900 = 900 seconds (15 minutes).
9 = Remaining requests.
850 = Approximate seconds until the limit resets.

legacyHeaders: false
This disables older rate-limiting headers:
X-RateLimit-Limit
X-RateLimit-Remaining
X-RateLimit-Reset

These headers belong to the older convention.Since we're using standardized headers with draft-8, you generally don't need the legacy headers.


## Testing
checking whether your backend code works correctly and produces the expected results.
We write test cases to verify that each part works correctly and that the complete API behaves as expected.
1. Unit testing
Tests a single function or module in isolation for eg Test whether getCarById() returns a car correctly.
2. Integration testing
Tests whether multiple backend components work together for eg Test whether GET /api/v1/cars returns the correct response through Express.

## Prerequisites

- Node.js
- npm

## Installation

Navigate to the backend directory:

cd MS


Install dependencies:

npm install


## Environment Configuration

Create a `.env` file in the server root directory.

Example:

env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173


Ensure `.env` is included in `.gitignore`.

## Run Development Server

npm run dev

Backend API will be available at:

http://localhost:5000


## API Endpoints

| GET | `/health` | Health check |
| GET | `/api/cars` | Retrieve all cars |

## Example API Requests

### Get all cars

GET http://localhost:5000/api/cars


## Run Tests

Run all tests:

npm test


Run tests in watch mode:

npm run test:watch

