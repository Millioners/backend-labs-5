# Lab 5 - Keycloak Auth
## Фесенко Владислав Юрійович
## Група:6.1213-2пі
## Запуск
docker compose up -d
npm run start:dev
Swagger: http://localhost:3000/api

## Keycloak
Realm: Demo-Realm
Client: products-app
URL: http://localhost:8080

## Роли
- ProductsApiViewer - GET /products, GET /categories
- ProductsApiWriter - POST / PUT / DELETE

## Пользователи
- viewer / 12345 - только Viewer
- writer / 12345 - только Writer

## Тестирование
- Без токена -> 401
- viewer GET -> 200, POST -> 403
- writer POST -> 201
- client_credentials GET -> 200