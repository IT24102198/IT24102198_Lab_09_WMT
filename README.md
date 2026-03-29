# WMT_Lab (Postman API Only)

This project now runs as a backend API only. Use Postman to test all endpoints.

## 1. Start Backend

From project root:

```powershell
node server.js
```

Or from backend folder:

```powershell
npm run dev
```

Server base URL:

```text
http://localhost:3000
```

MongoDB connection:

```text
mongodb://localhost:27017/food
```

## 2. Postman Requests

### Create Student

- Method: POST
- URL: `http://localhost:3000/students`
- Body (raw JSON):

```json
{
	"name": "John Silva",
	"email": "john@example.com",
	"faculty": "Computing",
	"year": 2
}
```

### Create Menu Item

- Method: POST
- URL: `http://localhost:3000/menu-items`
- Body (raw JSON):

```json
{
	"name": "Chicken Kottu",
	"price": 650,
	"category": "Lunch",
	"isAvailable": true
}
```

### Get Menu Items

- Method: GET
- URL: `http://localhost:3000/menu-items`

### Create Order

- Method: POST
- URL: `http://localhost:3000/orders`
- Body (raw JSON):

```json
{
	"student": "PUT_STUDENT_OBJECT_ID_HERE",
	"items": [
		{
			"menuItem": "PUT_MENU_ITEM_OBJECT_ID_HERE",
			"quantity": 1
		}
	]
}
```

Note: Use only raw ObjectId values (24 hex chars). Do not include text like `ID:`.

### Get Orders

- Method: GET
- URL: `http://localhost:3000/orders?page=1&limit=10`

### Update Order Status

- Method: PATCH
- URL: `http://localhost:3000/orders/{orderId}/status`
- Body (raw JSON):

```json
{
	"status": "DELIVERED"
}
```

### Delete Order

- Method: DELETE
- URL: `http://localhost:3000/orders/{orderId}`

### Analytics: Daily Orders

- Method: GET
- URL: `http://localhost:3000/analytics/daily-orders`

### Analytics: Top Menu Items

- Method: GET
- URL: `http://localhost:3000/analytics/top-menu-items`

### Analytics: Total Spent by Student

- Method: GET
- URL: `http://localhost:3000/analytics/total-spent/{studentId}`