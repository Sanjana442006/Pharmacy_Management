# API Documentation

## Base URL

```
http://localhost:3000
```

---

# 1. Add Medicine

**POST**

```
/medicines
```

### Request

```json
{
    "name":"Paracetamol",
    "category":"Tablet",
    "stock":100,
    "price":25
}
```

### Response

```json
{
    "id":1,
    "name":"Paracetamol",
    "category":"Tablet",
    "stock":100,
    "price":"25.00"
}
```

---

# 2. Get Medicines

**GET**

```
/medicines
```

Returns all medicines.

Uses Redis Cache.

---

# 3. Update Stock

**PUT**

```
/medicines/:id
```

### Request

```json
{
    "stock":5
}
```

Updates stock.

If stock becomes less than 10, a Low Stock Event is triggered.

---

# 4. Get Low Stock Medicines

**GET**

```
/medicines/low-stock
```

Returns medicines having stock below 10.

---

# 5. Place Order

**POST**

```
/orders
```

### Request

```json
{
    "user_id":1,
    "medicine_id":1,
    "quantity":2
}
```

### Business Logic

- Validate Medicine
- Validate Stock
- Acquire Redis Lock
- Update Stock
- Calculate Total
- Store Order
- Release Redis Lock

---

# 6. Get Order Details

**GET**

```
/orders/:id
```

Returns order details.

---

## Status Codes

| Code | Meaning |
|------|---------|
|200|Success|
|201|Created|
|400|Bad Request|
|404|Not Found|
|500|Internal Server Error|