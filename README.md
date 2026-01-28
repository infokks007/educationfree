# EducationFree

A fully functional educational resources website built with React 18 and Vite.

## Features

- **User Authentication**: Login system with form validation using localStorage
- **Protected Routes**: Secure access to dashboard and category pages
- **Two Category Pages**:
  - Apps & Mods: Premium educational apps with AI features
  - Class 8 Resources: Sample papers, question banks, and study tools
- **Instagram Verification**: Social verification flow before accessing downloads
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean, gradient-based interface with smooth animations

## Tech Stack

- React 18
- Vite
- React Router DOM
- localStorage for data persistence
- Custom CSS with animations

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ProtectedRoute.jsx
│   ├── VerificationModal.jsx
│   └── VerificationModal.css
├── pages/
│   ├── Login.jsx
│   ├── Login.css
│   ├── Dashboard.jsx
│   ├── Dashboard.css
│   ├── AppsMods.jsx
│   ├── Class8Resources.jsx
│   └── CategoryPage.css
├── utils/
│   └── auth.js
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Routes

- `/` - Login page
- `/dashboard` - User dashboard (protected)
- `/apps-mods` - Apps & Mods category (protected)
- `/class-8` - Class 8 Resources category (protected)

## Features Details

### Login System
- Name, contact, and email validation
- 10-digit phone number requirement
- Email format validation
- Session management with localStorage

### Instagram Verification
- Two-step verification process
- Opens Instagram link to follow @edutechieofficial
- Verification confirmation before download/access
- Persistent verification status per category

### Category Pages
- **Apps & Mods**: Download link to MediaFire for app mods package
- **Class 8 Resources**: Access to web-based study resources

## Code Conventions

- Functional components with React hooks
- camelCase for variables and functions
- PascalCase for component names
- kebab-case for CSS classes
- localStorage keys prefixed with 'educationfree_'

## License

This project is open source and available for educational purposes.
