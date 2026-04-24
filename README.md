# 🗺️ Map Web App — Cấu Trúc Dự Án

## Kiến trúc tổng thể

```text
Client (React/Next.js) → API Gateway → FastAPI Backend → PostgreSQL / Redis
                                              ↕
                                        External APIs
                                    (Google Maps, Payment)
```

## Luồng xử lý Backend

```text
Route → Controller → Service → Model → DB
```

---

## 📁 Cấu Trúc Thư Mục Toàn Dự Án

```text
map-web-app/
│
├── backend/                        # FastAPI Backend
│   ├── app/
│   │   │
│   │   ├── api/                    # Khai báo route / endpoint
│   │   │   ├── __init__.py
│   │   │   ├── auth_routes.py
│   │   │   ├── map_routes.py
│   │   │   ├── order_routes.py
│   │   │   ├── payment_routes.py
│   │   │   └── token_routes.py
│   │   │
│   │   ├── controllers/            # Nhận request, gọi service
│   │   │   ├── __init__.py
│   │   │   ├── auth_controller.py
│   │   │   ├── map_controller.py
│   │   │   ├── order_controller.py
│   │   │   ├── payment_controller.py
│   │   │   └── token_controller.py
│   │   │
│   │   ├── services/               # Xử lý business logic
│   │   │   ├── __init__.py
│   │   │   ├── auth_service.py
│   │   │   ├── device_service.py
│   │   │   ├── map_service.py
│   │   │   ├── order_service.py
│   │   │   ├── payment_service.py
│   │   │   ├── subscription_service.py
│   │   │   └── token_service.py
│   │   │
│   │   ├── models/                 # ORM Model (SQLAlchemy)
│   │   │   ├── __init__.py
│   │   │   ├── device.py
│   │   │   ├── order.py
│   │   │   ├── payment.py
│   │   │   ├── subscription.py
│   │   │   ├── token.py
│   │   │   └── user.py
│   │   │
│   │   ├── schemas/                # Pydantic request/response schema
│   │   │   ├── __init__.py
│   │   │   ├── auth_schema.py
│   │   │   ├── common_schema.py
│   │   │   ├── map_schema.py
│   │   │   ├── order_schema.py
│   │   │   └── payment_schema.py
│   │   │
│   │   ├── repositories/           # Tầng truy vấn DB (Repository Pattern)
│   │   │   ├── __init__.py
│   │   │   ├── base_repository.py
│   │   │   ├── order_repository.py
│   │   │   ├── payment_repository.py
│   │   │   └── user_repository.py
│   │   │
│   │   ├── config/                 # Cấu hình ứng dụng
│   │   │   ├── __init__.py
│   │   │   ├── database.py
│   │   │   └── settings.py
│   │   │
│   │   ├── utils/                  # Helper / tiện ích dùng chung
│   │   │   ├── __init__.py
│   │   │   ├── hash_helper.py
│   │   │   ├── jwt_helper.py
│   │   │   └── response_helper.py
│   │   │
│   │   ├── dependencies/           # FastAPI Dependency Injection
│   │   │   ├── __init__.py
│   │   │   └── auth_dependency.py
│   │   │
│   │   └── middleware/             # Middleware xử lý request/response
│   │       ├── __init__.py
│   │       ├── cors_middleware.py
│   │       └── logging_middleware.py
│   │
│   ├── migrations/                 # Alembic DB migrations
│   │   ├── versions/
│   │   ├── env.py
│   │   └── alembic.ini
│   │
│   ├── tests/                      # Unit & Integration tests
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_auth.py
│   │   ├── test_order.py
│   │   └── test_payment.py
│   │
│   ├── main.py                     # Entrypoint FastAPI app
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/                       # React / Next.js Frontend
│   ├── public/
│   │   ├── favicon.ico
│   │   └── assets/
│   │       └── images/
│   │
│   ├── src/
│   │   ├── app/                    # Next.js App Router
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   └── (main)/
│   │   │       ├── map/
│   │   │       ├── orders/
│   │   │       └── profile/
│   │   │
│   │   ├── components/             # UI Components
│   │   │   ├── common/             # Button, Input, Modal...
│   │   │   ├── map/                # MapView, Marker, Overlay...
│   │   │   ├── order/              # OrderCard, OrderForm...
│   │   │   └── layout/             # Header, Sidebar, Footer
│   │   │
│   │   ├── hooks/                  # Custom React Hooks
│   │   │   ├── useAuth.ts
│   │   │   ├── useMap.ts
│   │   │   └── useOrder.ts
│   │   │
│   │   ├── services/               # API call layer (axios/fetch)
│   │   │   ├── api.ts              # Axios instance
│   │   │   ├── authService.ts
│   │   │   ├── mapService.ts
│   │   │   └── orderService.ts
│   │   │
│   │   ├── store/                  # State management (Zustand / Redux)
│   │   │   ├── authStore.ts
│   │   │   ├── mapStore.ts
│   │   │   └── orderStore.ts
│   │   │
│   │   ├── types/                  # TypeScript type definitions
│   │   │   ├── auth.types.ts
│   │   │   ├── map.types.ts
│   │   │   └── order.types.ts
│   │   │
│   │   └── utils/                  # Frontend utilities
│   │       ├── formatDate.ts
│   │       └── mapHelpers.ts
│   │
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── docker/                         # Docker configuration
│   ├── backend.Dockerfile
│   ├── frontend.Dockerfile
│   └── nginx.conf
│
├── .github/
│   └── workflows/
│       ├── ci.yml                  # CI pipeline
│       └── deploy.yml              # CD pipeline
│
├── docker-compose.yml
├── docker-compose.prod.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 📐 Nguyên Tắc Kiến Trúc

| Tầng | Trách nhiệm |
|------|------------|
| `api/` | Khai báo route, nhận HTTP request |
| `controllers/` | Parse input, gọi service, trả response |
| `services/` | Toàn bộ business logic |
| `repositories/` | Truy vấn DB, tách biệt logic DB |
| `models/` | Định nghĩa bảng DB (ORM) |
| `schemas/` | Validate dữ liệu vào/ra (Pydantic) |

---

## 🚀 Khởi Chạy Dự Án

```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend
cd frontend
npm install
npm run dev

# Docker (toàn bộ stack)
docker-compose up --build
hiện map giao diện 
```


```text
1. road_mode
   Đi đường phố / xe máy / ô tô
   => dùng map matching để bám vào đường thật

2. outdoor_mode
   Hiking / camping / đi rừng
   => dùng GPS thô + lọc nhiễu + nối điểm

User chọn chế độ
↓
App bắt đầu ghi GPS
↓
Backend lưu GPS gốc
↓
Nếu road_mode:
    lọc điểm lỗi
    map matching vào đường thật
    nếu mất GPS thì nối theo đường có khả năng nhất
↓
Nếu outdoor_mode:
    lọc điểm lỗi
    giữ đúng GPS
    nếu mất GPS thì nối thẳng / đánh dấu đoạn mất tín hiệu
↓
Tạo polyline cuối cùng
↓
Hiển thị lên map

chức năng 
1.1 Tạo route
- start route (bắt đầu ghi)
- stop route (kết thúc)
- lưu thông tin route (mode, type, thời gian, vị trí)

1.2 Lấy dữ liệu route
- lấy danh sách route của user
- lấy chi tiết route
- lấy polyline để vẽ map
- lấy route_point (debug)
- lấy segment

1.3 Phân loại route
recorded_route         = ghi GPS thật
follow_recorded_route  = đi theo route cũ
generate_from_poi      = tạo route từ POI

📍 2. Nhóm: GPS Tracking (core)
2.1 Ghi nhận GPS
- nhận GPS từ app
- lưu route_point
- validate accuracy
2.2 Detect lỗi GPS
- GPS jump (nhảy vị trí)
- GPS noise (accuracy cao)
- GPS lost (mất tín hiệu)
2.3 Chia segment
gps_normal
gps_lost
gps_error
map_matched
manual_fixed
🧠 3. Nhóm: Xử lý route
3.1 Map matching (road_mode)
- ép GPS vào đường thật
- xử lý lệch đường
- reconnect khi mất GPS
3.2 Outdoor mode
- giữ GPS thật
- smooth nhẹ
- đánh dấu đoạn mất GPS
3.3 Tạo polyline
- raw_gps
- filtered_gps
- map_matched
- manual_edited
✏️ 4. Nhóm: Chỉnh sửa route
4.1 Edit route
- kéo điểm (move_point)
- thêm điểm (add_point)
- xoá điểm (delete_point)
- nối lại segment (reconnect_segment)
4.2 Versioning
- mỗi lần edit → tạo polyline mới
- is_active = true
- polyline cũ giữ lại
🔍 5. Nhóm: Phân tích POI
5.1 Match POI
- tìm POI gần route_segment
- tính match_score (0-100)
- distance_to_target
5.2 Match route / road
- so sánh với route mẫu
- overlap_percent
5.3 Lưu kết quả
route_segment_match
🧭 6. Nhóm: Tạo route từ POI (Option 2)
6.1 Analyze POI
- lấy danh sách POI có match >= 80%
6.2 User chọn POI
- chọn thứ tự POI
- chọn required / optional
6.3 Tạo route mới
route_type = generate_from_poi
parent_route_id = route gốc
6.4 Lưu plan
route_poi_plan
6.5 Generate đường
current_location
→ POI1
→ POI2
→ ...
→ destination
🧭 7. Nhóm: Follow route
- đi theo route cũ
- detect lệch đường
- cảnh báo user
📊 8. Nhóm: Phân tích & thống kê
- tổng distance
- duration
- tốc độ trung bình
- thời gian dừng
⚡ 9. Nhóm: Realtime tracking
- nhận GPS liên tục
- update segment realtime
- update polyline realtime
- trả về cho app vẽ live
🔌 10. API cần làm
Route
POST   /routes/start
POST   /routes/{id}/stop
GET    /routes
GET    /routes/{id}
GPS
POST   /routes/{id}/points
GET    /routes/{id}/points
Segment / Polyline
GET    /routes/{id}/segments
GET    /routes/{id}/polyline
POST   /routes/{id}/reprocess
Edit
POST   /routes/{id}/edit
POI
POST   /routes/{id}/analyze-poi
GET    /routes/{id}/matches
Generate from POI
POST   /routes/from-poi
GET    /routes/{id}/poi-plan
Follow route
POST   /routes/{id}/follow
GET    /routes/{id}/deviation
```

---

## API Response JSON Chuẩn

Đề xuất dùng một envelope thống nhất cho toàn bộ API backend để frontend dễ parse, log và xử lý lỗi.

### 1. Response thành công

```json
{
  "success": true,
  "code": "ROUTE_DETAIL_OK",
  "message": "Lấy chi tiết route thành công",
  "data": {
    "route_id": "route_001"
  },
  "meta": {
    "request_id": "req_20260424_001",
    "timestamp": "2026-04-24T10:30:00Z"
  },
  "errors": null
}
```

### 2. Response lỗi

```json
{
  "success": false,
  "code": "ROUTE_NOT_FOUND",
  "message": "Không tìm thấy route",
  "data": null,
  "meta": {
    "request_id": "req_20260424_002",
    "timestamp": "2026-04-24T10:31:00Z"
  },
  "errors": [
    {
      "field": "route_id",
      "message": "route_001 không tồn tại"
    }
  ]
}
```

### 3. Response danh sách có phân trang

```json
{
  "success": true,
  "code": "ROUTE_LIST_OK",
  "message": "Lấy danh sách route thành công",
  "data": [
    {
      "route_id": "route_001",
      "route_name": "Morning Ride",
      "route_mode": "road_mode",
      "route_type": "recorded_route",
      "status": "completed",
      "total_distance_m": 12450.5,
      "duration_sec": 2780,
      "created_at": "2026-04-24T08:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 125,
    "total_pages": 7,
    "request_id": "req_20260424_003",
    "timestamp": "2026-04-24T10:32:00Z"
  },
  "errors": null
}
```

### 4. Quy ước field

| Field | Ý nghĩa |
|------|----------|
| `success` | `true/false`, frontend check nhanh trạng thái |
| `code` | Mã nghiệp vụ ổn định để app xử lý logic |
| `message` | Mô tả ngắn gọn cho người đọc log / debug |
| `data` | Payload chính của API |
| `meta` | Metadata như `page`, `limit`, `timestamp`, `request_id` |
| `errors` | Danh sách lỗi chi tiết theo field hoặc business rule |

### 5. Gợi ý code trả về

| HTTP | `success` | Ví dụ `code` |
|------|-----------|--------------|
| `200` | `true` | `ROUTE_DETAIL_OK`, `ROUTE_LIST_OK` |
| `201` | `true` | `ROUTE_CREATED`, `POINT_CREATED` |
| `400` | `false` | `VALIDATION_ERROR` |
| `401` | `false` | `UNAUTHORIZED` |
| `403` | `false` | `FORBIDDEN` |
| `404` | `false` | `ROUTE_NOT_FOUND`, `POINT_NOT_FOUND` |
| `409` | `false` | `ROUTE_ALREADY_STOPPED` |
| `500` | `false` | `INTERNAL_SERVER_ERROR` |

### 6. Ví dụ response cho API route detail

Áp dụng tốt cho `GET /routes/{id}` vì schema SQL hiện tại xoay quanh `route` là bảng gốc.

```json
{
  "success": true,
  "code": "ROUTE_DETAIL_OK",
  "message": "Lấy chi tiết route thành công",
  "data": {
    "route": {
      "route_id": "route_001",
      "route_name": "Morning Ride",
      "user_id": "user_123",
      "device_id": "device_abc",
      "route_mode": "road_mode",
      "route_type": "recorded_route",
      "parent_route_id": null,
      "start_time": "2026-04-24T06:30:00Z",
      "end_time": "2026-04-24T07:15:00Z",
      "start_lat": 10.7769,
      "start_lon": 106.7009,
      "end_lat": 10.8042,
      "end_lon": 106.7218,
      "total_distance_m": 12450.5,
      "duration_sec": 2700,
      "status": "completed",
      "created_at": "2026-04-24T06:30:00Z"
    },
    "summary": {
      "point_count": 320,
      "segment_count": 6,
      "active_polyline_version": 2
    },
    "polyline": {
      "polyline_id": 12,
      "source_type": "map_matched",
      "polyline_text": "encoded_polyline_here",
      "point_count": 320,
      "distance_m": 12450.5,
      "version": 2,
      "is_active": true
    },
    "segments": [
      {
        "segment_id": 101,
        "segment_order": 1,
        "segment_type": "map_matched",
        "distance_m": 2500.0,
        "duration_sec": 600,
        "confidence": 96.5
      }
    ]
  },
  "meta": {
    "request_id": "req_20260424_004",
    "timestamp": "2026-04-24T10:33:00Z"
  },
  "errors": null
}
```

---

## Xem Sơ Qua Schema `map web mobile.sql`

Hiện tại file [backend/map web mobile.sql](</c:/Users/acebi/Documents/GitHub/map-web-app/backend/map web mobile.sql>) mô tả khá hợp lý cho bài toán tracking và xử lý route.

### 1. Bảng lõi

| Bảng | Vai trò |
|------|---------|
| `route` | Bảng gốc của một hành trình |
| `route_point` | Các điểm GPS thô theo thời gian |
| `route_polyline` | Dữ liệu polyline sau xử lý, có version |
| `route_segment` | Chia route thành từng đoạn để phân tích |
| `route_edit` | Lưu lịch sử chỉnh sửa route |

### 2. Bảng phân tích / gợi ý

| Bảng | Vai trò |
|------|---------|
| `poi` | Danh mục địa điểm |
| `route_segment_match` | Kết quả match segment với `poi`, `road`, `saved_route` |
| `route_poi_plan` | Kế hoạch route mới sinh từ POI |

### 3. Nhận xét nhanh

- `route` là aggregate root, gần như mọi bảng khác đều bám vào `route_id`.
- Thiết kế đã tách rõ `raw GPS` (`route_point`) và dữ liệu hiển thị/đã xử lý (`route_polyline`), rất ổn cho bài toán map matching.
- `route_segment` giúp xử lý tốt các đoạn `gps_lost`, `map_matched`, `manual_fixed`.
- `route_edit` + `route_polyline.version` phù hợp cho chức năng edit route và giữ lịch sử.
- `route_segment_match` và `route_poi_plan` mở đường cho tính năng gợi ý route từ POI rất tự nhiên.

### 4. Gợi ý bổ sung sau này

- Nên thêm index cho `route_id`, `user_id`, `device_id`, `recorded_at`, `created_at`.
- Nên chuẩn hóa kiểu thời gian sang `timestamp` hoặc `timestamp with time zone` nếu dùng PostgreSQL.
- Nên có ràng buộc `NOT NULL` cho các field bắt buộc như `route.route_id`, `route.user_id`, `route.start_time`, `route_point.route_id`, `route_point.recorded_at`.
- Có thể thêm `deleted_at` hoặc `is_deleted` nếu sau này cần soft delete.
