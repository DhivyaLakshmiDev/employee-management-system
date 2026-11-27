# Employee Management System — Full Stack

Stack: Java 17, Spring Boot 3.3.5, Spring Web, Spring Data JPA, Hibernate, MySQL, React 18, Vite, Axios.

## Features
- Create, list, view by ID, update and delete employees (CRUD).
- Search employees in the React UI.
- Required-field and email validation.
- Duplicate email protection.

## Run backend
1. Install JDK 17+, Maven and MySQL 8+.
2. Edit `backend/src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD`.
3. From `backend`, run `mvn spring-boot:run`.
4. API base URL: `http://localhost:8080/api/employees`.

## Run frontend
1. Install Node.js 18+.
2. From `frontend`, run `npm install`, then `npm run dev`.
3. Open the Vite URL, usually `http://localhost:5173`.

## API
- GET `/api/employees`
- GET `/api/employees/{id}`
- POST `/api/employees`
- PUT `/api/employees/{id}`
- DELETE `/api/employees/{id}`

Example JSON: `{"firstName":"Anu","lastName":"Kumar","email":"anu@example.com","department":"Engineering","designation":"Developer"}`

This is a local-development/interview-practice starter. Add authentication, authorization, tests, pagination, production secrets management and deployment configuration before production use.
