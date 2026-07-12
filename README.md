# FlyRank AI Internship — Week 1 Capstone

A foundational Node.js project developed as part of the FlyRank AI Internship program. This repository establishes the development environment, project conventions, and baseline structure for building AI-assisted applications throughout the internship.

## Objective

Build a well-organized, version-controlled Node.js project that demonstrates:

- Proficiency with Git workflows and conventional commit practices
- Effective use of AI-assisted development tools (Cursor AI)
- Clean project structure and coding conventions suitable for team collaboration
- A solid foundation for future capstone milestones

## Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment for server-side JavaScript |
| **Git** | Version control and collaboration |
| **Cursor AI** | AI-assisted code generation, review, and refactoring |

## Project Structure

```
flyrank-capstone/
├── src/                # Application source code
│   ├── index.js        # Application entry point
│   └── utils/          # Shared utility functions
├── tests/              # Unit and integration tests
├── .gitignore          # Git ignore rules
├── CLAUDE.md           # AI assistant guidelines and conventions
├── LICENSE             # MIT License
├── package.json        # Project metadata and dependencies
└── README.md           # Project documentation
```

## Installation

### Prerequisites

| Tool | Version | Install |
|---|---|---|
| **Node.js** | v18 or later | [nodejs.org](https://nodejs.org/) |
| **npm** | v9 or later | Included with Node.js |
| **Git** | Latest stable | [git-scm.com](https://git-scm.com/) |

Verify your environment before continuing:

```bash
node --version   # v18.0.0 or higher
npm --version
git --version
```

[Cursor](https://cursor.com/) is recommended for AI-assisted development but is not required to run the project.

### 1. Clone the Repository

```bash
git clone https://github.com/yashas-588/flyrank-capstone.git
cd flyrank-capstone
```

### 2. Install Dependencies

```bash
npm install
```

This project has no third-party dependencies in Week 1. The install step validates your Node.js environment and prepares the project for future packages.

### 3. Run the Application

```bash
npm start
```

Expected output:

```
FlyRank Capstone — Week 1
```

### Development Commands

| Command | Description |
|---|---|
| `npm start` | Run the application |
| `npm run dev` | Run with file watching (Node.js v18+) |
| `npm test` | Run the test suite |

## Future Improvements

- [ ] Add Express.js or Fastify for HTTP server capabilities
- [ ] Integrate environment variable management with `dotenv`
- [ ] Set up ESLint and Prettier for consistent code formatting
- [ ] Add Jest or Vitest for automated testing
- [ ] Implement CI/CD pipeline with GitHub Actions
- [ ] Connect to external APIs or AI services for capstone features
- [ ] Add Docker support for containerized deployment
- [ ] Expand documentation with API references and contribution guidelines

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
