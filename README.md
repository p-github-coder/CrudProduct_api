# Product CRUD API

A product CRUD API built with Express.js, using in-memory storage (data resets on restart).

## Run

    npm install
    npm start

The server runs at http://localhost:3000

## Endpoints

| Method | URL           | Action          | Body               |
|--------|---------------|-----------------|--------------------|
| POST   | /products     | Create          | `name`, `price`    |
| GET    | /products     | Get all         |                    |
| GET    | /products/:id | Get one         |                    |
| PUT    | /products/:id | Update          | `name` and/or `price` |
| DELETE | /products/:id | Delete          |                    |

`requests.http` has a sample request for each (VS Code REST Client extension).
