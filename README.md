# 🎯 Tic-Tac-Toe with Turborepo & Docker

A modern tic-tac-toe game built with Turborepo monorepo structure and containerized with Docker.

## 🚀 Features

- **Monorepo Structure**: Organized with Turborepo for efficient builds
- **Docker Support**: Full containerization for development and production
- **Modular Game Logic**: Separated game logic into reusable package
- **Modern UI**: Clean, responsive design with animations
- **Keyboard Support**: Play with number keys 1-9, reset with 'R'

## 🏗️ Architecture

```
├── apps/game/          # Main game application
├── packages/game-logic # Reusable game logic package
├── Docker configs      # Development and production containers
└── Turborepo config    # Monorepo build configuration
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose

### Development with Docker
```bash
# Start development server
npm run docker:dev

# Game available at http://localhost:3000
```

### Production with Docker
```bash
# Build and run production container
npm run docker:build
npm run docker:run

# Or use docker-compose
docker-compose up tic-tac-toe-prod
# Game available at http://localhost:3001
```

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build all packages
npm run build
```

## 🎮 How to Play

1. Players take turns clicking cells to place X's and O's
2. First player to get 3 in a row wins
3. Use keyboard shortcuts:
   - Number keys 1-9 to make moves
   - 'R' to reset game

## 🔧 Tech Stack

- **Turborepo**: Monorepo build system
- **Docker**: Containerization
- **Vanilla JavaScript**: Game logic and UI
- **CSS3**: Modern styling with animations
- **Nginx**: Production web server

## 📦 Docker Commands

```bash
# Development
docker-compose up tic-tac-toe-dev

# Production
docker-compose up tic-tac-toe-prod

# Build production image
docker build -f apps/game/Dockerfile -t tic-tac-toe .

# Run production container
docker run -p 3000:3000 tic-tac-toe
```

## 🚀 Deployment

The production Docker image uses nginx and is optimized for serving static assets with gzip compression enabled.


---

## Setup Instructions

1. **Create the directory structure** as shown above
2. **Copy each file** into its respective location
3. **Run the following commands**:

```bash
# Initialize the project
npm install

# Development with Docker
npm run docker:dev

# Or production build
npm run docker:build && npm run docker:run
```

This creates a complete monorepo tic-tac-toe game with:
- ✅ Turborepo for efficient builds
- ✅ Docker for containerization
- ✅ Modular package structure
- ✅ Modern responsive UI
- ✅ Full game functionality
- ✅ Development and production Docker configs