# api.md — Media Vault API Reference

---

## 🛡️ Authentication

### Register

`POST /api/auth/register`

**Body:**

```json
{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

**Response:**

```json
{
  "token": "JWT_TOKEN"
}
```

---

### Login

`POST /api/auth/login`

**Body:**

```json
{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

**Response:**

```json
{
  "token": "JWT_TOKEN"
}
```

---

## 📁 File Management

> All routes below require the `Authorization: Bearer <token>` header.

---

### Get Upload URL + Create File Record

`POST /api/files`

**Body:**

```json
{
  "contentType": "image/png",
  "size": 123456,
  "isPrivate": true
}
```

**Response:**

```json
{
  "uploadUrl": "https://s3...",
  "file": {
    "id": "uuid",
    "url": "https://s3...",
    "key": "uploads/userId/uuid.png",
    "mimeType": "image/png",
    "size": 123456,
    "isPrivate": true
  }
}
```

➡️ **Client must PUT the file to the `uploadUrl` directly.**

---

### List User Files

`GET /api/files`

**Response:**

```json
[
  {
    "id": "uuid",
    "url": "https://s3...",
    "key": "uploads/userId/uuid.png",
    "mimeType": "image/png",
    "size": 123456,
    "isPrivate": true,
    "createdAt": "2025-08-05T..."
  }
]
```

---

### Download File (Signed URL)

`GET /api/files/:id/download`

**Response:**

```json
{
  "url": "https://s3...signed"
}
```

---

### Toggle File Visibility

`PATCH /api/files/:id`

**Body:**

```json
{
  "isPrivate": false
}
```

**Response:**

```json
{
  "id": "uuid",
  "isPrivate": false
}
```

---

### Delete File

`DELETE /api/files/:id`

**Response:** `204 No Content`

---

## ⚠️ Validations

- Allowed `contentType`s:
  - `image/jpeg`, `image/png`, `image/webp`, `video/mp4`
- Max file size: **10 MB**
