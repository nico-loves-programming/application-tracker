# Contributing

## Setup

**Requirements:** Node.js 22, npm, Git and Docker Desktop.

Clone the repository and install the dependencies & Copy .env.example to .env. Adjust the values if needed:

```bash
git clone https://github.com/nico-loves-programming/application-tracker.git
cd application-tracker

copy .env.example .env
```

Start the database and install dependencies:

```bash
docker compose up -d

cd frontend
npm ci

cd ../backend
npm ci
npx prisma migrate dev
```

## Development

Start the frontend and backend in separate terminals using `npm run dev`

Before submitting changes, run the available checks (`lint`, `format:check`, `typecheck`, `test` and `build`) in both projects.

## Pull Requests

- Create a branch for your changes.
- Use clear commit messages.
- Open a Pull Request against `main`.
- Make sure all CI checks pass.
