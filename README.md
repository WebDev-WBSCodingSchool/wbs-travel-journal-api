# WBS Travel Journal API

Starter code for authentication/authorization module at WBS Coding School

## Setup

- Fork repo
- Clone into your computer
- `cd` into working directory
- `npm i` to install dependencies
- create a `.env.development.local` file with variables:
  - `MONGO_URI` set to the same MongoDB connection string as the auth server.
  - `DB_NAME` ONLY in case you want to override the default `travel-journal` (must match `DB_NAME` for auth server)
  - `PORT` ONLY in case you want to override the default `8000`

## Commands

- `npm run dev`: Starts development server, pulling environment variables from `.env.development.local` file
- `npm start`: Builds and starts production server, pulling environment variables from `.env.production.local` file

## Usage

The code is organised by feature. Each feature folder holds its routes, controller, model and Zod schemas. Code that several features use lives in shared folders, reached through the `#config`, `#db` and `#middleware` aliases in the `imports` field of `package.json`. Imports inside and between features are relative and keep the `.ts` extension.

```bash
src
├── app.ts                    # Entry point, mounts the routers
├── config
│   └── index.ts              # Validates environment variables (shared, #config)
├── db
│   └── index.ts              # MongoDB connection with Mongoose (shared, #db)
├── middleware                # Shared middleware (#middleware)
│   ├── errorHandler.ts
│   ├── index.ts
│   ├── notFoundHandler.ts
│   └── validateBody.ts
└── posts                     # Feature: posts
    ├── posts.controller.ts   # Request handlers
    ├── posts.model.ts        # Mongoose model (Post)
    ├── posts.routes.ts       # Router for /posts
    └── posts.schemas.ts      # Zod schemas
```

## Setup checklist

- Run the development server
- Look through each file to get an overview of the application
- Test each of the endpoints
