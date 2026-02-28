# To-Do List App

A simple, responsive to-do list application built with React and Vite.

## Features

- **Add tasks** — Type a task and click "Add" to add it to your list
- **Delete tasks** — Remove tasks you no longer need
- **Reorder tasks** — Move tasks up or down to prioritize them
- **Responsive design** — Works on desktops, tablets, and small mobile screens

## Tech Stack

- **React 19** — UI library
- **Vite 7** — Build tool and dev server
- **CSS** — Custom styling with media queries for responsiveness

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/class15-to-do-app.git
   cd class15-to-do-app/my-to-app-list
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the app in your browser at the URL shown in the terminal (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy.

## Project Structure

```
my-to-app-list/
├── src/
│   ├── App.jsx          # Root component
│   ├── ToDoList.jsx     # Main to-do list component
│   ├── index.css        # Global styles
│   └── main.jsx         # App entry point
├── package.json
└── README.md
```

## License

This project is open source and available for personal and educational use.
