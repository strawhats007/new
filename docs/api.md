# API Routes

## Public

### `GET /api/health`
Health check endpoint. Returns status, timestamp, and uptime.

### `POST /api/v1/contact`
Submit contact form.
```json
{ "name": "string", "email": "string", "message": "string" }
```

### `GET /api/v1/products`
List all products from Supabase.

### `POST /api/v1/discount/validate`
Validate a discount code.
```json
{ "code": "string", "subtotal": "number" }
```

## Protected (requires session or admin)

### `POST /api/v1/orders`
Create a new order. Requires auth session.
```json
{
  "customer_name": "string",
  "phone": "string",
  "address": "string",
  "city": "string",
  "payment_method": "string",
  "items": [{ "product_id": "number", "quantity": "number", "price": "number" }]
}
```

### `POST /api/v1/upload/avatar`
Upload user avatar. Rate limited: 10/hour.

### `POST /api/v1/upload/order-attachment`
Upload order attachment. Rate limited: 10/hour.

## Auth

### `GET /auth/callback`
Supabase PKCE auth callback. Exchanges code for session.
