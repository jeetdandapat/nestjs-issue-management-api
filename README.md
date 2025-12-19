# Multi-Tenant Issue Management API (NestJS)

## Overview
This project is a backend assignment built using NestJS for managing issues across multiple organizations.
Each organization (tenant) has fully isolated data, enforced at the backend level.

## Tech Stack
- Node.js
- NestJS
- TypeScript
- MongoDB (Atlas)
- Mongoose
- REST APIs (JSON)

## Features Implemented
- Multi-tenant architecture using organizationId
- Issue creation and retrieval
- Role-based authorization (ADMIN / MEMBER)
- Header-based mocked authentication
- MongoDB persistence

## Multi-Tenancy Implementation
Each issue record stores an `organizationId`.
All database queries are scoped using this field to ensure strict data isolation between organizations.

## Authorization Strategy
Authentication is mocked using request headers.
Authorization logic is enforced in the service layer to prevent unauthorized actions such as updates or deletes by non-admin users.

## Preventing Cross-Organization Data Leaks
The `organizationId` is always derived from the request context (headers) and never from client input.
All read and write operations are filtered by this value.

## Scaling Considerations
At large scale (e.g., 100,000 organizations), the system would require:
- Database indexing on organizationId
- Possible database sharding
- Caching layer for frequent reads

## Skipped Features
Due to the strict time limit:
- Authentication system
- Automated testing
- Advanced validations
were intentionally skipped.

## Setup Instructions

1. Clone the repository
2. Install dependencies
   ```bash
   npm install
