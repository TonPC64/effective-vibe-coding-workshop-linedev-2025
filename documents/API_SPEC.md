# Posts API (CRUD + List)

Base URL: /api

Common headers

- Accept: application/json
- Content-Type: application/json

Error shape

- { error: { code, message, details? } }

Post example (matching UI mock)

```json
{
  "id": "1",
  "author": {
    "name": "Sarah Johnson",
    "avatar": "/user-profile-illustration.png",
    "username": "sarah.j"
  },
  "content": "Just finished an amazing hike in the mountains! The view was absolutely breathtaking.",
  "image": "/mountain-landscape.jpg", // null if no image
  "timestamp": "2 hours ago", // UI-friendly string; server may provide ISO timestamp instead
  "likes": 24,
  "comments": 8,
  "isLiked": false
}
```

Pagination

- Use page & limit (page-based) or cursor & limit (cursor-based)
- Envelope: items[], meta { limit, page }, cursor { next }

Endpoints

### GET /posts/feed

- Query: page, limit, cursor, sort, since
- Returns: paginated feed of posts (respecting privacy and ranking)

### GET /posts/user/:userId

- Query: page, limit, cursor, sort
- Returns: paginated list of posts for the given user (filtered by viewer permissions)

### POST /posts

- Auth required
- Body: { id?, author?, content?, image?, timestamp?, likes?, comments?, isLiked? }
- Returns: created post
- Validation: content or attachments required; limits on content length and attachment count

### GET /posts/:postId

- Returns: single post (403 if viewer not allowed)

### PUT /posts/:postId

- Auth required (owner/admin)
- Body: partial updates allowed (e.g., content, image, privacy)
- Returns: updated post

### DELETE /posts/:postId

- Auth required (owner/admin)
- Behavior: prefer soft-delete (set deletedAt)
- Returns: 204 No Content or deleted representation

Notes

- Keep attachment uploads handled by a dedicated upload service (out of scope for this spec).
