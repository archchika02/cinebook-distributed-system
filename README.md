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
