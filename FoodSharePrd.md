# 1. Executive Summary

Food waste remains one of the major sustainability challenges worldwide while many charitable organizations struggle to meet increasing food demands.

FoodShare is a cloud-native MERN web application designed to connect individual food donors with registered charitable organizations.

Unlike commercial food delivery systems, FoodShare focuses on simplifying the donation workflow while ensuring transparency, accountability and ease of use.

To keep the scope appropriate for an academic project, advanced features such as real-time notifications and geolocation are intentionally excluded.

The platform supports three user roles:

- Donor
- Association
- Administrator

---

# 2. Problem Statement

Large quantities of edible food are discarded every day.

At the same time:

- charities experience food shortages
- many potential donors have no easy way to donate surplus food
- existing donation processes are often informal and difficult to track

A lightweight digital platform can simplify the donation lifecycle while providing transparency for all participants.

---

# 3. Project Goals

The application should:

- reduce friction in food donation
- allow donors to publish available food
- allow associations to reserve donations
- prevent multiple reservations of the same donation
- provide administrators with moderation capabilities
- be deployed on a cloud infrastructure

---

# 4. Target Users

## Donor

Individuals or businesses wishing to donate food.

Needs:

- simple registration
- create donations
- monitor donation status

---

## Association

Registered charities or NGOs.

Needs:

- browse available donations
- reserve donations
- manage reserved donations

---

## Administrator

Platform manager.

Needs:

- manage users
- moderate donations
- resolve abuse
- monitor platform activity

---

# 5. User Roles

| Role        | Permissions                                                               |
| ----------- | ------------------------------------------------------------------------- |
| Donor       | Create donations, edit own donations, cancel donations, view reservations |
| Association | Browse donations, reserve donations, cancel reservation                   |
| Admin       | Full CRUD on users, donations and reservations                            |

---

# 6. Functional Requirements

## Authentication

Users can:

- Register
- Login
- Logout
- Reset password (optional bonus)

Authentication via:

- JWT
- bcrypt password hashing

---

## User Management

Users have:

- first name
- last name
- email
- password
- phone
- role

Roles:

- donor
- association
- admin

---

## Donation Management

A donor can:

- Create donation
- Edit donation
- Delete donation
- View own donations

Donation fields:

- Title
- Description
- Category
- Quantity
- Expiration date
- Creation date
- Status

Status:

- Available
- Reserved
- Completed
- Cancelled

---

## Reservation Management

Association users can:

- Reserve available donation
- Cancel reservation before completion
- View reservation history

Rules:

One donation can only have one active reservation.

---

## Administration

Admin dashboard includes:

User management

- View users
- Disable users
- Delete users

Donation moderation

- Delete inappropriate donations
- Update status

Reservation overview

Platform statistics

---

# 7. Non-Functional Requirements

## Performance

- Response time < 2 seconds
- Pagination on donation list

---

## Security

- JWT Authentication
- Password hashing
- Input validation
- Protected API routes
- Role-based authorization

---

## Scalability

Backend should follow:

- MVC architecture
- RESTful API
- Modular services
- Environment configuration

---

## Availability

Deployment on cloud platform:

Frontend:

- Vercel

Backend:

- Render

Database:

- MongoDB Atlas

---

#8. System Architecture

React
│
Axios
│
Express REST API
│
Controllers
│
MongoDB Atlas

#9. Database Design

User

\_id
name
email
password
role
phone
address
isVerified
createdAt

Donation

\_id
donor
title
description
category
quantity
expirationDate
status
createdAt

Reservation

\_id
association
donation
status
reservedAt
completedAt

#10. Entity Relationships

User
│
├── creates
│
▼
Donation
│
└──── reserved by ─────► Reservation
│
▼
User
(Association)

# 11. User Stories

### Donor

As a donor,

I want to create a food donation

so that an association can reserve it.

---

As a donor,

I want to edit my donation

so that the information remains accurate.

---

As a donor,

I want to know whether my donation has been reserved.

---

### Association

As an association,

I want to browse available donations

so that I can reserve food for my organization.

---

As an association,

I want to reserve a donation

so that it is no longer available to others.

---

As an association,

I want to see my reservation history.

---

### Admin

As an administrator,

I want to manage users

to ensure platform integrity.

---

As an administrator,

I want to remove inappropriate donations.

---

# 12. Acceptance Criteria

## Donation Creation

Given a donor is authenticated

When they submit a valid donation

Then the donation appears in the available list.

---

## Reservation

Given a donation is available

When an association reserves it

Then

- reservation is created
- donation becomes Reserved
- no other reservation is allowed

---

## Authorization

Given a donor

When attempting to access the admin dashboard

Then access is denied.

---

# 13. Tech Stack

## Frontend

- React
- React Router
- Axios
- Tailwind
- React Hook Form

---

## Backend

- Node.js
- Express.js
- JWT
- bcrypt
- Mongoose

---

## Database

MongoDB Atlas

---

## Deployment

Frontend

- Vercel

Backend

- Render

Database

- MongoDB Atlas

---

## Version Control

Git

GitHub

---

# 14. Folder Structure

foodshare/

frontend/
src/
pages/
components/
hooks/
services/
context/
layouts/

backend/
controllers/
models/
routes/
middleware/
config/
utils/

#15. Future Improvements

The following features are intentionally excluded from Version 1 but could be added later:

- Geolocation
- Push notifications
- Email notifications
- Chat between donor and association
- Food image recognition
- AI-powered food categorization
- Analytics dashboard
- Mobile application
- Multi-language support
- Rating system
