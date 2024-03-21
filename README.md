# Design System for Amelia WordPress Booking Plugin

This project focuses on creating a design system for the Amelia WordPress booking plugin using Vue.js. Our goal is to enhance the user interface and experience consistency throughout the plugin.

## Prerequisites

Before contributing to this project, please ensure you have the following tools installed:

- Node.js
- NVM (Node Version Manager)
- pnpm (Performant npm)

### Node Version Management with NVM

To maintain consistency across different development environments, we use NVM (Node Version Manager) for managing Node.js versions.

#### Installing NVM

If NVM is not already installed on your machine, you can follow the installation instructions on the [NVM GitHub page](https://github.com/nvm-sh/nvm).

#### Using NVM

We recommend using the Latest LTS (Long-Term Support) version of Node.js for this project. To install and use the latest LTS version, execute the following commands:

```bash
nvm install --lts
nvm use --lts
```

## Getting Started

To set up your development environment and start contributing to the design system, follow these steps:

1. Clone the project repository and navigate to the project directory:

   ```bash
   git clone git@bitbucket.org:tmsplugins/amelia-design-system.git
   cd amelia-design-system
   ```

2. Install the project dependencies using pnpm:

   ```bash
   pnpm install
   ```

### Linting and Formatting with ESLint and Prettier

To ensure code quality and consistency, we use ESLint for linting and Prettier for formatting. Here are the commands to run these tools:

#### Lint with [ESLint](https://eslint.org/)

To identify and report on patterns found in ECMAScript/JavaScript code, we use ESLint. It helps in finding problematic patterns or code that doesn't adhere to certain style guidelines.

To run ESLint, use the following command:

```sh
pnpm lint
```

This command will check your code for any linting errors based on the project's ESLint configuration.

#### Format with [Prettier](https://prettier.io//)

Prettier is an opinionated code formatter that supports many languages and integrates with most editors. It removes all original styling and ensures that all outputted code conforms to a consistent style.

To format your code using Prettier, use the following command:

```sh
pnpm format
```

This command will automatically format your code files according to the project's Prettier configuration, ensuring consistency across your codebase.

### Build Instructions

#### Compile and Hot-Reload for Development

When working on the project, you might want to see your changes reflected immediately. For this purpose, you can use the following command to compile your project and set up hot-reloading:

```sh
pnpm dev
```

#### Compile and Minify for Production

To compile and minify your project for production use, execute the following command:

```sh
pnpm build
```

This will generate a `dist` directory with the compiled assets, ready for production deployment.
