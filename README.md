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

- [Node.js](https://nodejs.org/) v18 or later
- [Git](https://git-scm.com/)
- [Cursor](https://cursor.com/) (recommended for AI-assisted development)

### Setup

```bash
# Clone the repository
git clone https://github.com/<your-username>/flyrank-capstone.git
cd flyrank-capstone

# Install dependencies
npm install

# Run the application
npm start
```

### Development

```bash
# Run in development mode
npm run dev

# Run tests
npm test
```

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
