# Wooden Store App

Wooden Store is a furniture and wooden-products ecommerce application.

## Project Structure

```text
backend/   Rails 8 API application
frontend/  React, TypeScript, Vite, Tailwind CSS, daisyUI application
docs/      Local planning documents, ignored by Git
```

## Development Notes

- Use Node `20.19.0` or newer for the frontend.
- Use Ruby `3.2.2` for the Rails backend unless the backend `.ruby-version` changes.
- Keep changes incremental and commit after each completed version or milestone.
- The `docs/` folder is intentionally ignored by Git for local planning files.

## Commit Workflow

Use small versioned commits as milestones are completed:

```sh
git status
git add .
git commit -m "Set up project structure"
```

## Initial Setup

Backend:

```sh
cd backend
bundle install
bin/rails db:prepare
bin/rails server
```

Frontend:

```sh
cd frontend
npm install
npm run dev
```
