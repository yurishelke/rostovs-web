# Rostovs Web Project - Qwen Code Context

## Project Overview

Rostovs Web is a Next.js 16.0.4 application bootstrapped with `create-next-app`. The project is built with React 19.2.0 and React DOM 19.2.0, using Tailwind CSS v4 for styling. It's a modern web application that follows Next.js App Router conventions with TypeScript support.

## Architecture & Technologies

- **Framework**: Next.js 16.0.4 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with PostCSS
- **Font**: Geist and Geist Mono fonts (Google Fonts)
- **Linting**: ESLint with Next.js and TypeScript configurations
- **Build Tool**: Next.js built-in tooling

## Project Structure

```
rostovs-web/
├── app/                    # Next.js App Router structure
│   ├── layout.tsx          # Root layout with metadata and font setup
│   ├── page.tsx            # Home page component
│   └── globals.css         # Global styles and Tailwind imports
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── next.config.ts          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── postcss.config.mjs      # PostCSS configuration
└── eslint.config.mjs       # ESLint configuration
```

## Key Features

1. **Dark Mode Support**: The application includes both light and dark theme variants using CSS variables
2. **Responsive Design**: Built with Tailwind CSS for responsive layouts
3. **Modern Font Loading**: Uses Next.js font optimization for Geist family fonts
4. **Type Safety**: Full TypeScript support throughout the application

## Building and Running

### Development
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
The development server will start at http://localhost:3000

### Production
```bash
npm run build    # Builds the application for production
npm run start    # Starts the production server
```

### Linting
```bash
npm run lint     # Checks for code quality issues
```

## Development Conventions

1. **File Structure**: Uses Next.js App Router with the `app` directory
2. **Styling**: Tailwind CSS classes are used for styling (no custom CSS beyond global styles)
3. **TypeScript**: All components and utilities should use TypeScript
4. **Component Structure**: Functional components using React with TypeScript
5. **Path Aliases**: Uses `@/*` path alias for imports (configured in tsconfig.json)

## Key Configuration Files

- `next.config.ts`: Next.js configuration (currently empty)
- `tsconfig.json`: TypeScript configuration with Next.js plugin
- `postcss.config.mjs`: PostCSS configuration with Tailwind CSS plugin
- `eslint.config.mjs`: ESLint configuration extending Next.js recommendations

## Components

- `app/layout.tsx`: Contains the root HTML structure and metadata
- `app/page.tsx`: Main home page component with sample content
- `app/globals.css`: Global styles and theme variables

## Development Notes

- The project is currently in a basic state with the default Next.js starter content
- The main page component is in `app/page.tsx` and can be modified to build the application
- Font optimization is set up for Geist fonts from Vercel
- Dark mode is implemented using CSS variables and media queries

## Deployment

The application is configured for deployment on Vercel (as indicated in README), but can be deployed to any platform that supports Next.js 16 applications.

This configuration file serves as the context for future development work on this Next.js project.