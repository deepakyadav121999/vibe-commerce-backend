# Backend

Node.js backend API for the shopping cart.

## Important: Create .env File First!

Before running, create a `.env` file in the backend folder:
and for mongodb uri you have to setup the own 
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
NODE_ENV=development
```

Without this file, the app won't work!

## How to Run

```bash
npm install
node seed.js
npm start
```

Server runs on http://localhost:5000

## What's Inside

- **models/** - MongoDB schemas (Product, Cart, Order)
- **routes/** - API endpoints
- **config/** - Database connection
- **seed.js** - Adds sample products to database

## API Routes

**Products**
- GET /api/products
- GET /api/products/:id

**Cart**
- GET /api/cart
- POST /api/cart
- PUT /api/cart/:itemId
- DELETE /api/cart/:itemId

**Checkout**
- POST /api/checkout
- GET /api/checkout/orders

## Database

Uses MongoDB. Make sure it's running before starting the server.

Connection: `mongodb://localhost:27017/vibe-commerce`

## Tech Used

- Express.js
- MongoDB + Mongoose
- CORS enabled
