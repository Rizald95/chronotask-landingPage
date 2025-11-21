# ChronoTask Landing Page

A high-fidelity, responsive landing page for a modern task management application. This project features a clean UI, 3D floating elements, scroll-triggered animations, and a fully functional mobile sidebar.

## Features

- **Modern UI/UX**: Clean aesthetics with a focus on whitespace and typography (Inter font).
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices.
- **Interactive Elements**:
    - **Floating 3D Icons**: Decorative elements that float and bounce to add depth.
    - **Scroll Animations**: Sections smoothly fade in and move up as you scroll down.
    - **Mobile Sidebar**: A smooth off-canvas menu for mobile navigation.
- **Key Sections**:
    - **Hero**: Engaging headline with floating 3D elements.
    - **Solutions**: Features a mock browser dashboard with a custom tab and animated reveal.
    - **Integrations**: Showcases supported tools.
    - **Testimonials**: Grid layout with user reviews and a video preview card.
    - **Pricing**: Clear pricing tables.
    - **Footer**: Comprehensive footer with links and decorative icons.

## Tech Stack

- **Framework**: [React](https://react.dev/) (v19)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  Clone the repository (if applicable) or navigate to the project directory.
2.  Install dependencies:

    ```bash
    npm install
    ```

### Running Locally

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

- `src/components`: Contains all React components (Hero, Navbar, SolutionsSection, etc.).
- `src/assets`: Static assets like images and icons.
- `src/App.tsx`: Main application component assembling the sections.
- `src/index.css`: Global styles and Tailwind directives.
