# Credit Guard Backend API

The backend API for the **Credit Guard** mobile application. This RESTful service manages retailer data, credit transactions, and the retailer flagging network.

## 🚀 Features

- **Authentication**: OTP-based login (mocked for demo) and JWT session management.
- **Retailer Management**: Register retailers with photo, location, and KYC details. Search and retrieve retailer profiles.
- **Transactions**: Record goods issued (credit) and repayments. Auto-calculate outstanding balances.
- **Credit Guard Network**: Flag retailers for default or fraud. Admin review system for flags.
- **Privacy & Compliance**: 
    - **Aadhaar**: Strict masking (XXXXXXXX1234) enforced at API and database level. Raw numbers are never stored.
    - **Face Data**: Explicit consent required. Data retention policies enforced. Secure embedding storage.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JSON Web Tokens (JWT)
- **Documentation**: Swagger / OpenAPI

## 📦 Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Configuration**:
    Create a `.env` file in the root directory with the following variables:
    ```env
    PORT=5001
    MONGO_URI=mongodb://localhost:27017/credit-guard
    JWT_SECRET=your_jwt_secret_key_here
    ```

4.  **Start the Server**:
    - For development (with nodemon):
      ```bash
      npm run dev
      ```
    - For production:
      ```bash
      npm start
      ```

## 🧪 Testing

This project uses **Jest** and **Supertest** for unit and integration testing.

To run the tests:

```bash
npm test
```

This will execute all unit tests for models and integration tests for API routes using an in-memory MongoDB instance.

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to mobile (Generates random 4-digit code)
- `POST /api/auth/verify-otp` - Verify OTP and get Token

### Retailers
- `POST /api/retailers` - Register a new retailer (Requires consent)
- `GET /api/retailers` - Search retailers (query param: `?query=name`)
- `GET /api/retailers/:id` - Get retailer details
- `POST /api/retailers/search/face` - Search retailer by face (Mock)

### Transactions
- `POST /api/transactions/issue` - Issue goods (Credit)
- `POST /api/transactions/repayment` - Record repayment
- `GET /api/transactions/retailer/:id` - Get transaction history

### Flags
- `POST /api/flags` - Report a retailer
- `GET /api/flags` - List flags (Admin)
- `PATCH /api/flags/:id` - Update flag status (Admin)

## 📚 Documentation

API documentation is available via Swagger UI:
- **URL**: `http://localhost:5001/api-docs`

## 📂 Project Structure

```
src/
├── config/         # Database configuration
├── controllers/    # Request handlers
├── middleware/     # Auth and error middleware
├── models/         # Mongoose schemas
├── routes/         # API route definitions
├── app.js          # Express app setup
└── server.js       # Entry point
```
