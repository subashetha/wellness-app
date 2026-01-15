# Wellness App

A comprehensive web application designed to help users track their health, habits, and happiness. The Wellness App provides a personalized dashboard to monitor nutrition, fitness, mental health, and sleep patterns.

## Features

-   **User Dashboard**: A central hub to view daily progress and summaries for various wellness categories.
-   **Activity Logging**: Easily log meals, workouts, mood/meditations, and sleep hours via intuitive modals.
-   **Wellness Categories**:
    -   **Nutrition**: Track meals and calories.
    -   **Fitness**: Log workouts and estimate steps.
    -   **Mental Health**: Monitor mood and track meditation sessions.
    -   **Sleep**: Log daily sleep duration and view weekly averages.
-   **Educational Content**: Access a carousel of recent articles on nutrition, fitness, mental health, and sleep.
-   **User Accounts**: Registration and Login functionality (integrated with backend).
-   **Responsive Design**: Optimized for various screen sizes with a clean, modern UI.

## Tech Stack

-   **Frontend**: HTML5, CSS3, Vanilla JavaScript.
-   **Backend Integration**: The application communicates with a RESTful API (expected on `http://localhost:8080`) to store and retrieve user logs.
-   **Fonts**: Google Fonts (Poppins, Outfit, Roboto).
-   **Icons**: SVG icons for social media and avatars.

## Setup and Installation

### Prerequisites

1.  **Backend Server**: Ensure you have the backend API running locally on port `8080`. This frontend connects to `http://localhost:8080/api/wellnesslogs`.
2.  **Web Browser**: Any modern web browser (Chrome, Firefox, Edge, etc.).

### Running the Application

1.  **Clone the Repository**:
    ```bash
    git clone <repository-url>
    cd wellness-app
    ```

2.  **Launch the Frontend**:
    You can open the `home.html` file directly in your browser, or strictly recommended, use a local static server (like [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for VS Code or `python -m http.server`).

    **Using Python:**
    ```bash
    python -m http.server 8000
    ```
    Then navigate to `http://localhost:8000/home.html`.

3.  **Login/Register**:
    -   Navigate to the **Register** page to create a new account (or **Login** if you already have credentials).
    -   Once logged in, you will be redirected to the **Dashboard**.

## Usage

1.  **Home Page**: Explore wellness categories and read featured articles.
2.  **Dashboard**:
    -   View "Welcome, [User]" message.
    -   Check daily summaries for Nutrition, Fitness, Mental Health, and Sleep.
    -   Click the "Log" buttons to add new entries.
3.  **Logging Data**:
    -   **Meal**: Enter meal name and calories.
    -   **Workout**: Enter workout type and duration (minutes). Steps are estimated automatically.
    -   **Mood**: Enter current mood (stress level defaults to 5 internally).
    -   **Sleep**: Enter hours slept.

## Project Structure

-   `home.html` / `home.css` / `home.js`: Landing page logic and styles.
-   `dashboard.html` / `dashboard.css` / `dashboard.js`: Main user dashboard and logic for fetching/saving logs.
-   `login.html` / `register.html`: Authentication pages.
-   `wellnesslog.html`: Comprehensive view of wellness logs.
-   `profile.html`: User profile settings.
-   `assets/`: Contains images and SVG icons.

## API Endpoints (Reference)

The frontend expects the following API structure:
-   `GET /api/wellnesslogs?employee_id={id}`: Fetch logs for a user.
-   `POST /api/wellnesslogs`: Create a new wellness log entry.
