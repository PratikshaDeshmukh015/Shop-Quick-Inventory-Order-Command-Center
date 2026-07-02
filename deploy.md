# Deployment Notes

## Local development
- Install dependencies with `npm install`
- Start the app with `npm start`
- Run migrations with `npm run migrate`

## Container deployment
- Build image: `docker build -t shopquick-app .`
- Run container: `docker run -p 3000:3000 --env-file .env shopquick-app`

## Azure provisioning
- Initialize Terraform: `cd terraform && terraform init`
- Review changes: `terraform plan -var='db_admin_password=ReplaceWithStrongPassword'`
- Apply changes: `terraform apply -var='db_admin_password=ReplaceWithStrongPassword'`
