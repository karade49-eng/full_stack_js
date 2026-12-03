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

