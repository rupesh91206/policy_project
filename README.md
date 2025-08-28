# Spring Angular Auth

This is a Maven-based Spring Boot backend for login/signup functionality to support an Angular frontend.

## Features
- REST API endpoints for login and signup
- PostgreSQL database integration
- Password hashing with BCrypt
- CORS enabled for Angular frontend

## Endpoints
- POST `/api/auth/signup` — Register a new user
- POST `/api/auth/login` — Login with username and password

## Setup
1. Configure PostgreSQL credentials in `src/main/resources/application.properties`.
2. Run `mvn spring-boot:run` to start the backend server.

## Dependencies
- Spring Web
- Spring Boot DevTools
- Spring Data JPA
- Spring Data REST
- Lombok
- PostgreSQL Driver

## Note
This project only includes backend code. Connect your Angular frontend to the provided REST endpoints.
