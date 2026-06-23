# Blog API

Final project created with Node.js and Express.

## Features

* User Authentication (JWT)
* User CRUD
* Post CRUD
* Category CRUD
* Search Posts

## Technologies

* Node.js
* Express.js
* JWT
* bcryptjs

## API Endpoints

### Auth

POST /api/auth/register

POST /api/auth/login

### Users

GET /api/users

GET /api/users/:id

DELETE /api/users/:id

### Posts

POST /api/posts

GET /api/posts

GET /api/posts/:id

PUT /api/posts/:id

DELETE /api/posts/:id

GET /api/posts/search?q=text

### Categories

POST /api/categories

GET /api/categories

GET /api/categories/:id

PUT /api/categories/:id

DELETE /api/categories/:id
