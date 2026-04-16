MVC + Service Layer (KHUYÊN DÙNG)
Controller → Service → Model → DB

fastapi backend api 
backend/
├── app/
│   ├── api/                 # chỉ khai báo route / endpoint
│   │   ├── auth_routes.py
│   │   ├── payment_routes.py
│   │   ├── token_routes.py
│   │   └── map_routes.py
│   │
│   ├── controllers/         # nhận request từ route
│   │   ├── auth_controller.py
│   │   ├── payment_controller.py
│   │   ├── token_controller.py
│   │   └── map_controller.py
│   │
│   ├── services/            # xử lý logic
│   │   ├── auth_service.py
│   │   ├── payment_service.py
│   │   ├── token_service.py
│   │   ├── device_service.py
│   │   └── subscription_service.py
│   │
│   ├── models/              # model DB
│   │   ├── user.py
│   │   ├── payment.py
│   │   ├── token.py
│   │   ├── device.py
│   │   └── subscription.py
│   │
│   ├── schemas/             # request/response schema
│   │   ├── auth_schema.py
│   │   ├── payment_schema.py
│   │   ├── token_schema.py
│   │   └── common_schema.py
│   │
│   ├── config/
│   │   ├── database.py
│   │   └── settings.py
│   │
│   ├── utils/
│   │   ├── jwt_helper.py
│   │   ├── hash_helper.py
│   │   └── response_helper.py
│   │
│   └── dependencies/
│       └── auth_dependency.py
│
├── migrations/
├── tests/
├── main.py
└── requirements.txt

