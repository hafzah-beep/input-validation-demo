# Input Validation Demo

Demo middleware validasi input menggunakan Express.js.

## Fitur

* Validasi field wajib
* Validasi format email
* Validasi panjang password
* Middleware validation
* Structured JSON response

## Endpoint

### POST /register

Request:

```json
{
  "name": "Budi",
  "email": "budi@gmail.com",
  "password": "password123"
}
```

Response Success:

```json
{
  "success": true,
  "message": "Registrasi berhasil"
}
```

Response Error:

```json
{
  "success": false,
  "message": "Invalid input data"
}
```

## Menjalankan Project

```bash
npm install
node server.js
```
