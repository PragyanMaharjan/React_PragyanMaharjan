# Peoplely – React Developer Assessment

Peoplely is a simple and responsive user directory application built as part of the React Developer assessment. The application allows users to log in using a demo phone number, browse a list of users, search for specific users, and view their details.

The main goal of this project was to demonstrate my understanding of React, API integration, authentication, protected routes, component reusability, and basic testing.

## Features

- **Login:** A simple phone number login page with validation. For this assessment, the accepted demo number is `+254712345678`.
- **User Directory:** Fetches user information from JSONPlaceholder and displays it in an organized layout.
- **Search:** Users can search by name, username, email, company, or city. Results update as they type.
- **User Details:** Each user has a separate details page showing their contact information, address, website, and company details.
- **Protected Routes:** The directory and user details pages are accessible only after logging in.
- **Authentication:** Uses React Context API to manage authentication state and localStorage to keep users logged in after refreshing the page.
- **Responsive Design:** The interface is designed to work across desktop, tablet, and mobile devices.
- **Loading and Error Handling:** Includes loading indicators, API error messages, and a message when no matching users are found.
- **Logout:** Users can log out, which clears their stored authentication state.

## Technologies Used

- React 18
- JavaScript
- Vite
- React Router DOM
- Context API
- Fetch API
- Lucide React
- CSS
- Vitest
- React Testing Library

## Getting Started

To run the project locally, make sure you have Node.js (version 18 or later) and npm installed.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd peoplely
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL provided in your terminal. By default, Vite usually runs the application at:

`http://localhost:5173`

## Demo Login

You can use the following phone number to access the application:

```text
Phone Number: +254712345678
```

The login functionality is mocked for this assessment. It does not send an OTP or perform real phone number verification.

## Testing

I have used Vitest and React Testing Library to test the `UserCard` component.

To run the tests in watch mode:

```bash
npm test
```

To run all tests once:

```bash
npm run test:run
```

## Building for Production

To create a production build, run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated production files will be available in the `dist/` directory.

## API Integration

The application uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock REST API to retrieve user information.

The endpoints used are:

- User list: `https://jsonplaceholder.typicode.com/users`
- Individual user: `https://jsonplaceholder.typicode.com/users/:id`

Since JSONPlaceholder is a public testing API, the user information displayed in the application is sample data.

## Project Structure

```text
src/
├── components/
│   └── Shared components and UserCard
├── context/
│   └── Authentication Context
├── pages/
│   └── Login, Directory, and User Details
├── services/
│   └── API requests
├── test/
│   └── Test configuration
├── App.jsx
├── main.jsx
└── index.css
```

## Additional Notes

- `/home` and `/users/:id` are protected routes. Users who are not logged in are redirected to the login page.
- Only the specified demo phone number is accepted.
- Authentication state is stored in `localStorage` and is cleared when the user logs out.
- This project is intended for demonstration and assessment purposes, rather than production use.

---


