⚙️ Setup Instructions
1️⃣ Install Vault

Download Vault:
https://developer.hashicorp.com/vault/downloads

2️⃣ Start Vault (Dev Mode)
vault server -dev

Copy:

Root Token: s.xxxxx
3️⃣ Set Environment Variables (PowerShell)
$env:VAULT_ADDR="http://127.0.0.1:8200"
$env:VAULT_TOKEN="s.xxxxx"
4️⃣ Store Email Credentials in Vault
vault kv put secret/contact-app \
email_user="yourgmail@gmail.com" \
email_pass="your_app_password"
5️⃣ Backend Setup
cd contactme
npm install

Run server:

node server.js

Server runs at:

http://localhost:5000
6️⃣ React Setup
cd client
npm install
npm start

Frontend runs at:

http://localhost:3000
📡 API Endpoints
Health Check
GET /

Response:

{
  "status": "ok",
  "message": "Contact API is running"
}
Send Contact Message
POST /contact
Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello!"
}
Response:
{
  "success": true,
  "message": "Email sent successfully"
}
🔐 Vault Secret Structure
secret/contact-app
{
  "email_user": "yourgmail@gmail.com",
  "email_pass": "app_password"
}