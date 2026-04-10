# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Railway Deployment

This app is a server-rendered React Router application with a Node runtime, so Railway is a good fit.

#### 1. Prepare environment variables

Create a local `.env` from `.env.example` for development.

For Railway, set one of these configurations in your service variables:

- `DATABASE_URL` using a MySQL connection string
- Railway MySQL reference variables such as `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD`, and `MYSQLDATABASE`

If your managed MySQL instance requires TLS, also set:

- `MYSQL_SSL=true`

#### 2. Create Railway services

- Create a Railway project
- Add a MySQL database service
- Add this GitHub repository as a service
- Attach the database variables to the app service

#### 3. Build and start commands

Railway can use the included `Dockerfile`, or you can configure native build commands:

```bash
npm run build
```

Start command:

```bash
npm run start
```

The app already uses Railway's injected `PORT` through `react-router-serve`.

#### 4. Deploy

After the first deploy, open the generated Railway domain and verify the home page and customer API flow.

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
