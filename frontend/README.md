# Task Management Frontend

Simple React UI for interacting with the Task Management API with authentication and task management.

## Features

✅ **Authentication**
- User registration
- User login
- JWT token management
- Protected routes

✅ **Task Management**
- View user tasks with pagination
- Create new tasks
- Edit existing tasks
- Delete tasks
- Filter by status and priority

✅ **User Dashboard**
- Display current user information
- Show user role
- Logout functionality

✅ **Responsive UI**
- Clean and modern design
- Mobile-friendly layout
- Error and success message display
- Loading states

## Tech Stack

- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

### Setup

1. **Install Dependencies**
```bash
cd frontend
npm install
```

2. **Start Development Server**
```bash
npm start
```

The application will open at `http://localhost:3000`

3. **Build for Production**
```bash
npm run build
```

## Project Structure

```
frontend/
├── public/              # Static files
│   └── index.html       # Main HTML file
├── src/
│   ├── components/      # Reusable React components
│   │   ├── TaskForm.js     # Task creation form
│   │   └── TaskList.js     # Task list display
│   ├── pages/           # Page components
│   │   ├── Login.js        # Login page
│   │   ├── Register.js     # Registration page
│   │   └── Dashboard.js    # Main dashboard
│   ├── services/        # API service
│   │   └── api.js          # Axios API client
│   ├── styles/          # CSS styles
│   │   ├── index.css       # Global styles
│   │   ├── auth.css        # Auth pages styles
│   │   ├── dashboard.css   # Dashboard styles
│   │   ├── form.css        # Form styles
│   │   └── task.css        # Task list styles
│   ├── App.js           # Main App component
│   └── index.js         # React entry point
├── package.json         # Dependencies
└── README.md           # This file
```

## Usage

### Register a New Account
1. Click on "Register" link on the login page
2. Enter username, email, and password
3. Click "Register" button
4. You'll be redirected to the dashboard

### Login
1. Enter your email and password
2. Click "Login" button
3. You'll be redirected to your dashboard

### Create a Task
1. In the dashboard, fill in the task form
2. Enter task title (required)
3. Add description (optional)
4. Select status and priority
5. Click "Create Task"

### Manage Tasks
- **View Tasks**: All your tasks are displayed in a grid
- **Edit Task**: Click "Edit" button to modify task details
- **Delete Task**: Click "Delete" button to remove a task
- **Pagination**: Use Previous/Next buttons to navigate through pages

### Logout
Click the "Logout" button in the top-right corner

## API Integration

The frontend communicates with the backend via REST API. All requests automatically include the JWT token in the Authorization header.

### API Configuration
Update the `API_URL` in `src/services/api.js` if your backend is running on a different URL:

```javascript
const API_URL = 'http://localhost:5000/api/v1';
```

## Available Scripts

```bash
npm start       # Start development server
npm build       # Build for production
npm test        # Run tests (to be implemented)
npm eject       # Eject from Create React App
```

## Security Notes

- **Token Storage**: JWT tokens are stored in localStorage
- **Protected Routes**: Dashboard requires authentication
- **Token Expiry**: Tokens expire after 7 days
- **HTTPS**: Use HTTPS in production

## Styling

The application uses custom CSS with a modern gradient theme:
- Primary Colors: #667eea (purple-blue) to #764ba2 (purple)
- Responsive grid layout for task cards
- Smooth transitions and hover effects

## Error Handling

- Network errors are displayed to the user
- Invalid credentials show authentication error messages
- Form validation errors are displayed inline
- API errors are caught and displayed in user-friendly messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend Connection Error
- Ensure backend is running on `http://localhost:5000`
- Check CORS configuration in backend `.env`
- Verify network connectivity

### Token Expiration
- Login again to refresh your token
- Token is valid for 7 days by default

### Task Not Appearing
- Refresh the page
- Check if task was created successfully
- Verify you have the correct user role

## Development

### Add New Task Properties
1. Update `createTaskSchema` and `updateTaskSchema` in `src/utils/validation.js`
2. Add form fields in `TaskForm.js`
3. Update API service in `src/services/api.js`

### Styling Changes
- Global styles: `src/styles/index.css`
- Component styles: Individual CSS files in `src/styles/`

## License

MIT

## Support

For issues or questions about the frontend, please refer to the backend README or create an issue in the repository.
