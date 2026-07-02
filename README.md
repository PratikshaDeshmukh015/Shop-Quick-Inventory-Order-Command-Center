# ShopQuick Inventory & Order Management System

This project provides a production-ready, containerized inventory and order web application with:

- Express.js API and static frontend
- Programmatic database migrations via SQL files
- Docker and Docker Compose support
- Terraform for Azure network and PostgreSQL provisioning
- GitHub Actions CI/CD with linting, tests, and security scanning

## Quick start

1. Install dependencies:
   npm install
2. Start the app locally:
   npm start
3. Visit http://localhost:3000

## Database migrations

Run migrations with:

npm run migrate

## Container deployment

Build and run locally:

docker compose up --build

## Infrastructure as Code

Initialize Terraform:

cd terraform
terraform init
terraform plan -var='db_admin_password=ReplaceWithStrongPassword'
