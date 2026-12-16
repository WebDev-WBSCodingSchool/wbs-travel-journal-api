# WBS Travel Journal API

Starter code for authentication/authorization module at WBS Coding School

## Setup

- Fork or clone the repo
- `cd` into working directory
- `npm i` to install dependencies
- create a `.env.development.local` file with variables:
  - `MONGO_URI` set to a MongoDB connection string
  - `DB_NAME` only if you want to override the default `travel-journal`
  - `PORT` only if you want to override the default `8000`

## Commands

- `npm run dev`: Starts development server, pulling environment variables from `.env.development.local` file
- `npm start`: Starts the production server from `dist/` (run `npm run build` first), pulling environment variables from `.env.production.local` file

## Endpoints

Every route starts with `/api`, so a single proxy rule in the SPA's development server (and a single rewrite rule in production) can send all API requests here.

| Method | Path             | Description    |
| ------ | ---------------- | -------------- |
| GET    | `/api/posts`     | List all posts |
| POST   | `/api/posts`     | Create a post  |
| GET    | `/api/posts/:id` | Get one post   |
| PUT    | `/api/posts/:id` | Update a post  |
| DELETE | `/api/posts/:id` | Delete a post  |

The matching frontend is the [Travel Journal SPA](https://github.com/WebDev-WBSCodingSchool/wbs-travel-journal-spa). It expects this API on `http://localhost:8000`.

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
    ├── posts.routes.ts       # Router for /api/posts
    └── posts.schemas.ts      # Zod schemas
```

## Setup checklist

- Run the development server
- Look through each file to get an overview of the application
- Test each of the endpoints
