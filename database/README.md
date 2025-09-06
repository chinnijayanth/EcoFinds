# Database Setup for EcoFinds

## Prerequisites
- PostgreSQL 12+ installed
- Database user with appropriate permissions

## Setup Instructions

### 1. Create Database
```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Create database
CREATE DATABASE ecofinds;

# Create user (optional)
CREATE USER ecofinds_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE ecofinds TO ecofinds_user;
```

### 2. Run Setup Script
```bash
# Run the setup script
psql -U postgres -d ecofinds -f setup.sql
```

### 3. Environment Variables
Set the following environment variable for the backend:
```bash
export DATABASE_URL="postgresql://ecofinds_user:your_password@localhost/ecofinds"
```

Or create a `.env` file in the backend directory:
```
DATABASE_URL=postgresql://ecofinds_user:your_password@localhost/ecofinds
```

## Database Schema

### Tables
- **users**: User accounts and profiles
- **products**: Product listings
- **cart_items**: Shopping cart items
- **purchases**: Purchase records
- **purchase_items**: Individual items in purchases

### Key Features
- User authentication and profiles
- Product listings with categories
- Shopping cart functionality
- Purchase history tracking
- Proper foreign key relationships
- Indexes for performance optimization

## Sample Data
The application will work with empty tables. Users can register and start adding products immediately.
