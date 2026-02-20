<a href="https://vercel.com/oss">
  <img alt="Vercel OSS Program" src="https://vercel.com/oss/program-badge.svg" />
</a>

# Invoicely - (Contributions Accepted)

Modern, open-source invoice generation platform built with Next.js and TypeScript.

> [!CAUTION]
> We do not allow vibe coding. Your PR will be rejected if the code quality is poor and vibe coded.

## Quick Start

### Prerequisites

- **Node.js**: Version 20 or higher
- **Yarn**: Version 4.9.1 or higher (automatically managed via `packageManager` field)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/legions-developer/invoicely.git
   cd invoicely
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Start development server**
   ```bash
   yarn dev
   ```

No environment variables are required. The app runs fully client-side.

## Tech Stack

### Core Framework

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5** - Type-safe JavaScript

### State Management

- **TanStack Query** - Server state management
- **Jotai** - Atomic state management
- **Zod** - Schema validation

### UI & Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Headless UI components
- **Shadcn/ui** - Re-usable components built on Radix
- **Lucide React** - Icon library
- **Motion** - Animation library
- **Next Themes** - Theme management

### PDF

- **React PDF** - PDF generation

### Development Tools

- **ESLint 9** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks

### Utilities

- **Date-fns** - Date manipulation
- **Lodash** - Utility functions
- **UUID** - Unique identifier generation

## Project Structure

```
invoicely/
├── src/
│   ├── app/           # App Router pages
│   ├── components/    # Reusable UI components
│   ├── constants/     # Application constants
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utility libraries
│   ├── providers/     # Context providers
│   ├── types/         # TypeScript type definitions
│   └── zod-schemas/   # Zod validation schemas
├── public/            # Static assets
├── package.json       # Dependencies
└── yarn.lock          # Dependency lock file
```

## Available Scripts

```bash
yarn dev              # Start Next.js development server (Turbopack)
yarn build            # Build for production
yarn start            # Start production server
yarn lint             # Lint the codebase
yarn lint:fix         # Fix linting issues
yarn format           # Format code with Prettier
yarn reset-repo       # Clean all build artifacts
```

## Naming Conventions

### Files and Directories

- **Directories**: Use lowercase with dashes (e.g., `components/auth-wizard`)
- **Components**: Use PascalCase for component files (e.g., `UserProfile.tsx`)
- **Client Components**: Add `.client.tsx` suffix for components using `"use client"`
- **Utilities**: Use camelCase for utility files (e.g., `formatCurrency.ts`)

### Variables and Functions

- **Variables**: Use camelCase (e.g., `userName`, `isLoading`, `hasError`)
- **Constants**: Use SCREAMING_SNAKE_CASE (e.g., `TOAST_OPTIONS`)
- **Functions**: Use camelCase with descriptive verbs (e.g., `createInvoice`, `validateEmail`)
- **Booleans**: Prefix with auxiliary verbs (e.g., `isLoading`, `hasPermission`, `canEdit`)

### TypeScript Types

- **Interfaces**: Use PascalCase (e.g., `UserProfile`, `InvoiceData`)
- **Zod Schemas**: Prefix with "Zod" (e.g., `ZodInvoiceSchema`, `ZodUserSchema`)
- **Type Exports**: Use named exports, avoid default exports

### Code Style

- Use the `function` keyword for pure functions
- Prefer named exports over default exports
- Use functional and declarative programming patterns
- Structure files: exported component, subcomponents, helpers, static content, types

## Contributing

We welcome contributions to Invoicely! Please follow these guidelines:

### Branch Naming Convention

- Format: `profilename/featurename`
- Examples: `john/add-dark-mode`, `sarah/fix-invoice-validation`

### Pull Request Guidelines

- **PR Title Format**: `type: description`
  - `feature: add invoice templates`
  - `fix: resolve authentication redirect issue`
  - `chore: update dependencies`

### Development Workflow

1. Fork the repository
2. Create a feature branch following the naming convention
3. Make your changes following the code style guidelines
4. Test your changes thoroughly
5. Submit a pull request with a descriptive title and description

### Code Review Process

- All PRs require review from at least one maintainer
- Ensure your code follows TypeScript best practices
- Write meaningful commit messages
- Keep PRs focused and atomic

## Libraries and Documentation

### Core Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

### Data Management

- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Jotai Documentation](https://jotai.org)
- [Zod Documentation](https://zod.dev)

### UI & Styling

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com)
- [Shadcn/ui Documentation](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)

### Development Tools

- [ESLint Documentation](https://eslint.org/docs)
- [Prettier Documentation](https://prettier.io/docs)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
 <a href="https://www.star-history.com/#legions-developer/invoicely&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=legions-developer/invoicely&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=legions-developer/invoicely&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=legions-developer/invoicely&type=Date" />
 </picture>
</a>
</div>
