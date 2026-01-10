# CineBook – Distributed Movie Ticket Booking System

CineBook is a distributed web-based movie ticket booking system designed to demonstrate
fault tolerance, concurrency control, and service-level distribution on a localhost environment.

## Architecture Overview
- Multiple backend service instances running on separate ports
- NGINX load balancer for request routing
- Health monitoring for fault detection
- Stateless backend services
- Centralized database (to be added)

## Services (Initial Phase)
| Service | Port |
|-------|------|
| Booking Service A | 3001 |
| Booking Service B | 3002 |
| NGINX Load Balancer | 80 |

This repository currently contains the initial architecture skeleton used to validate
distributed behavior before implementing business logic.

Archchika 
created package.json file "npm init -y" to run below terminal 1 and terminal 2

"npm install express dotenv" install for dependency 

# Terminal 1
npm start booking-service 
port 3002

# Terminal 2
npm start auth-service
port 3001

# Terminal 3
npm run dev (frontend)

# Terminal 4
nginx

Open http://localhost

Frontend loads

Call /api/booking/health

Kill booking service

Show failure

Restart service

Show recovery

📌 That demo = distributed system proof
--------------------------------------
📌 System Architecture & Integration (Member 1)
👤 Role

System Architect & Integration Lead

This section documents how the distributed components of the system are wired together and how to run them locally.

🧱 High-Level Architecture

The system is implemented as independent backend services, each running as a separate Node.js process on its own port.
All services are accessed through a single entry point provided by an NGINX reverse proxy.

Client / Browser
        |
        v
     NGINX (localhost:80)
        |
        |-- /api/auth     → auth-service (localhost:3001)
        |-- /api/booking  → booking-service (localhost:3002)


Services do not import each other

All communication is HTTP-based

Each service can be started/stopped independently

🔌 Services & Ports
Component	Port	Description
auth-service	3001	Authentication-related APIs
booking-service	3002	Booking-related APIs
NGINX	80	Reverse proxy / system entry point
🗂️ Relevant Files (Owned by Member 1)
README.md
nginx/
 └── nginx.conf

services/
 ├── auth-service/
 │   └── src/config/env.js
 └── booking-service/
     └── src/config/env.js

client/
 └── src/services/api.js   (base URLs only)


⚠️ Do not add business logic to these files.
They are used only for configuration and integration.

▶️ How to Run the System (Localhost)
1️⃣ Start Backend Services (in separate terminals)

Auth Service

cd services/auth-service
node src/index.js


Verify:

http://localhost:3001/health


Booking Service

cd services/booking-service
node src/index.js


Verify:

http://localhost:3002/health

2️⃣ Start NGINX (Reverse Proxy)

Make sure NGINX is installed and configured.

cd C:\nginx\nginx
.\nginx.exe

Verify NGINX is running:

netstat -ano | findstr :80

3️⃣ Access Services Through NGINX (Recommended)
http://localhost/api/auth/health
http://localhost/api/booking/health


⚠️ Frontend must not call backend services directly by port.
Always go through NGINX.

🧪 Health Check Endpoints

Each service exposes a health endpoint for verification:

GET /health


Example response:

{
  "service": "booking-service",
  "status": "UP"
}

⚠️ Important Rules for Teammates

❌ Do not hardcode ports in frontend logic

❌ Do not import one service into another

❌ Do not modify nginx.conf without coordination

✅ All new APIs should work behind /api/{service-name}

