# MVC + Service Layer (Khuyên dùng)

## Luồng xử lý

```text
Controller → Service → Model → DB
```

## FastAPI Backend API

Thư mục `backend` được tổ chức theo mô hình MVC kết hợp Service Layer:

```text
backend
├── app
│   ├── api                 # Chỉ khai báo route / endpoint
│   │   ├── auth_routes.py
│   │   ├── payment_routes.py
│   │   ├── token_routes.py
│   │   └── map_routes.py
│   │
│   ├── controllers         # Nhận request từ route
│   │   ├── auth_controller.py
│   │   ├── payment_controller.py
│   │   ├── token_controller.py
│   │   └── map_controller.py
│   │
│   ├── services            # Xử lý logic
│   │   ├── auth_service.py
│   │   ├── payment_service.py
│   │   ├── token_service.py
│   │   ├── device_service.py
│   │   └── subscription_service.py
│   │
│   ├── models              # Model DB
│   │   ├── user.py
│   │   ├── payment.py
│   │   ├── token.py
│   │   ├── device.py
│   │   └── subscription.py
│   │
│   ├── schemas             # Request/response schema
│   │   ├── auth_schema.py
│   │   ├── payment_schema.py
│   │   ├── token_schema.py
│   │   └── common_schema.py
│   │
│   ├── config
│   │   ├── database.py
│   │   └── settings.py
│   │
│   ├── utils
│   │   ├── jwt_helper.py
│   │   ├── hash_helper.py
│   │   └── response_helper.py
│   │
│   └── dependencies
│       └── auth_dependency.py
│
├── migrations
├── tests
├── main.py
└── requirements.txt
```
