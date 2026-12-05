# YouBloom Member Directory

A polished React demo application built for the youbloom technical interview task. It features mock phone authentication, a responsive member directory powered by the JSONPlaceholder REST API, real-time search filtering, and detailed member profile views.

## Demo Access

- **Valid Phone Number:** +254712345678

## Key Features

- **Authentication & Validation:** Phone number input with +254 country code validation, clear inline error feedback, and localStorage session persistence.
- **Directory & Live Search:** Fetches member data from JSONPlaceholder with loading, empty, and error states, plus dynamic filtering by name, username, email, or company.
- **Member Detail View:** Displays comprehensive profile information for a selected member with navigation back to the directory.
- **Unit Testing:** Includes unit tests built with Jest and React Testing Library.

## Tech Stack

- **Frontend:** React, JavaScript (ES6+), Tailwind CSS
- **Build Tool:** Vite
- **Testing:** Jest, React Testing Library

## Setup & Local Development

1. **Clone the repository:**

   ```bash
   git clone https://github.com/JUSTOH-CPP/youblomm-react-task.git
   cd youblomm-react-task
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

## Running Tests

Run the unit test suite using Jest and React Testing Library:

```bash
npm test
```
