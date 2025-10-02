# E-Commerce Platform

A full-stack e-commerce platform built with React, Node.js, Express, and SQLite.

## Features

- 🛍️ Product browsing with search and category filters
- 🛒 Shopping cart functionality
- 👤 User authentication (JWT)
- 🔐 Admin dashboard for product management
- 📱 Responsive design with TailwindCSS
- 🔄 Order management system
- ⭐ Product reviews and ratings

## Tech Stack

### Frontend

- React 18 with Vite
- React Router for navigation
- TailwindCSS for styling
- Axios for API calls
- React Query for state management

### Backend

- Node.js with Express
- SQLite database with Prisma ORM
- JWT authentication with refresh tokens
- bcrypt for password hashing
- Comprehensive middleware (CORS, Helmet, Rate limiting)

## Prerequisites

- Node.js 18+ and npm
- Docker (optional)

## Quick Start

1. **Clone and setup environment**

   ```bash
   # Windows
   copy server\.env.example server\.env
   copy client\.env.example client\.env

   # Linux/Mac
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

2. **Install dependencies**

   ```bash
   npm install
   cd server && npm install
   cd ../client && npm install
   cd ..
   ```

3. **Setup database and seed data**

   ```bash
   cd server
   npm run db:setup
   npm run seed
   cd ..
   ```

4. **Start development servers**

   ```bash
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Demo Credentials

### Admin User

- Email: admin@shop.test
- Password: Admin123!

### Regular User

- Email: user@shop.test
- Password: User123!

## API Documentation

### Authentication

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user

### Products

- `GET /api/products` - Get all products (supports search, category, pagination)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart

- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart

### Orders

- `POST /api/orders` - Create order from cart
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get specific order

### Reviews

- `POST /api/products/:id/reviews` - Add product review
- `GET /api/products/:id/reviews` - Get product reviews

## Development Scripts

### Root

- `npm run dev` - Start both client and server in development mode
- `npm run build` - Build both client and server for production
- `npm run test` - Run all tests

### Server

- `npm run dev` - Start server in development mode
- `npm run build` - Build server for production
- `npm run start` - Start production server
- `npm run db:setup` - Setup database
- `npm run seed` - Seed database with sample data
- `npm run test` - Run server tests

### Client

- `npm run dev` - Start client in development mode
- `npm run build` - Build client for production
- `npm run preview` - Preview production build
- `npm run test` - Run client tests

## Docker Deployment

1. **Build and run with Docker Compose**

   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Project Structure

```
├── README.md
├── docker-compose.yml
├── package.json
├── .env.example
├── server/
│   ├── package.json
│   ├── Dockerfile
│   ├── .env.example
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── index.ts
│       ├── app.ts
│       ├── config/
│       ├── middleware/
│       ├── lib/
│       ├── routes/
│       ├── controllers/
│       ├── schemas/
│       └── tests/
└── client/
    ├── package.json
    ├── Dockerfile
    ├── .env.example
    ├── index.html
    ├── vite.config.ts
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api/
        ├── components/
        ├── pages/
        ├── context/
        └── tests/
```

## Environment Variables

### Server (.env)

```
SERVER_PORT=5000
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET="your-access-secret"
JWT_REFRESH_SECRET="your-refresh-secret"
CORS_ORIGIN="http://localhost:5173"
NODE_ENV=development
```

### Client (.env)

```
VITE_API_URL=http://localhost:5000/api
```

## Known Limitations & Future Work

- Payment integration (Stripe/PayPal)
- Email notifications
- Advanced inventory management
- Product image uploads
- Advanced search with filters
- Wishlist functionality
- Social authentication
- Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License
