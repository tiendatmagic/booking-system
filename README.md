# Mini Booking Management System

This is a simple booking management application for a co-working space, built with Laravel and React.

## Tech Stack

- **Backend**: Laravel 13, MySQL, Sanctum (Auth), Repository & Service Layer.
- **Frontend**: React (Functional Components & Hooks), Material UI (MUI), Axios, React Hook Form, Dayjs.

## Installation and Setup

### 1. Backend Setup (Laravel)

1. Navigate to the `booking-system-api` directory.
2. Install dependencies: `composer install`
3. Copy the environment file: `cp .env.example .env`
4. Generate the application key: `php artisan key:generate`
5. Configure your database in the `.env` file.
6. Run migrations and seeders: `php artisan migrate:fresh --seed`
7. Start the server: `php artisan serve` (Defaults to http://localhost:8000)

### 2. Frontend Setup (React)

1. Navigate to the `booking-system-web` directory.
2. Install dependencies: `npm install`
3. Start the application: `npm start` (Defaults to http://localhost:3000)

## Main Features

- **Room List**: Displayed as a Grid of Cards on the Home page.
- **Booking Flow**: Users can click "BOOK NOW" on any room card to open a Modal.
- **View Bookings**: Each room modal displays the current booking schedule with status indicators (In Progress, Upcoming, Completed).
- **Create Booking**: Form inside the modal with overlapping time validation.
- **Authentication & RBAC**:
  - **Guest**: Can only view room cards.
  - **User**: Can login and book rooms.
  - **Admin**: Can manage all bookings and access the Admin Dashboard.
- **Modern UI**: Built with Material UI using "Roboto" font, supporting full mobile responsiveness.

## Design Decisions

- **Backend Architecture**: Used Repository and Service layers to separate query logic from business logic (overlap validation).
- **State Management**: Used React Context to manage global state (Auth, Bookings).
- **UI Aesthetics**: Premium design with smooth transitions, modern typography, and a clear separation between User and Admin areas.
