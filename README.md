# EcoFinds - Sustainable Second-Hand Marketplace

A full-stack application for buying and selling second-hand items, promoting sustainable consumption.

## Tech Stack
- **Frontend**: React with TypeScript
- **Backend**: FastAPI with Python
- **Database**: PostgreSQL
- **Authentication**: JWT tokens

## Project Structure
```
oodo/
├── frontend/          # React application
├── backend/           # FastAPI application
├── database/          # Database setup and migrations
├── start-backend.sh   # Backend startup script
├── start-frontend.sh  # Frontend startup script
└── README.md
```

## Features
- ✅ User authentication (register/login)
- ✅ Product listing creation and management
- ✅ Product browsing with search and filtering
- ✅ Shopping cart functionality
- ✅ Purchase history
- ✅ User dashboard with profile management
- ✅ Responsive design for mobile and desktop

## Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL 12+

### Quick Start

1. **Database Setup**
```bash
# Create PostgreSQL database
createdb ecofinds

# Run setup script
psql -d ecofinds -f database/setup.sql
```

2. **Start Backend**
```bash
./start-backend.sh
```
The backend will be available at http://localhost:8000

3. **Start Frontend** (in a new terminal)
```bash
./start-frontend.sh
```
The frontend will be available at http://localhost:3000

### Manual Setup

#### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
export DATABASE_URL="postgresql://postgres:password@localhost/ecofinds"
uvicorn main:app --reload
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update user profile

### Products
- `GET /api/products/` - List products (with search/filter)
- `GET /api/products/{id}` - Get product details
- `POST /api/products/` - Create product (authenticated)
- `PUT /api/products/{id}` - Update product (owner only)
- `DELETE /api/products/{id}` - Delete product (owner only)
- `GET /api/products/categories` - Get available categories
- `GET /api/products/user/my-products` - Get user's products

### Cart
- `GET /api/cart/` - Get cart items
- `POST /api/cart/` - Add item to cart
- `PUT /api/cart/{id}` - Update cart item quantity
- `DELETE /api/cart/{id}` - Remove item from cart
- `DELETE /api/cart/` - Clear cart

### Purchases
- `GET /api/purchases/` - Get purchase history
- `POST /api/purchases/` - Create purchase (checkout)
- `GET /api/purchases/{id}` - Get purchase details

## Environment Variables

Create a `.env` file in the backend directory:
```
DATABASE_URL=postgresql://postgres:password@localhost/ecofinds
SECRET_KEY=your-secret-key-change-in-production
```

## Features Overview

### User Authentication
- Secure JWT-based authentication
- User registration with email and username
- Profile management with editable fields

### Product Management
- Create, read, update, delete products
- Category-based organization
- Image support (URL-based)
- Availability status tracking

### Shopping Experience
- Browse products with search and filtering
- Add items to cart with quantity control
- Secure checkout process
- Purchase history tracking

### User Dashboard
- Profile management
- Product listing overview
- Quick access to all features

## Development

The application is built with minimal dependencies for easy setup and maintenance:

**Backend Dependencies:**
- FastAPI for API framework
- SQLAlchemy for database ORM
- PostgreSQL driver
- JWT authentication
- Password hashing

**Frontend Dependencies:**
- React with TypeScript
- React Router for navigation
- Axios for API calls
- CSS for styling (no external UI libraries)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for educational purposes as part of a hackathon challenge.
