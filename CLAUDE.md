# CLAUDE.md — AI Assistant Guidelines

Instructions for AI-assisted development in the FlyRank AI Internship capstone project.

## Coding Conventions

### JavaScript / Node.js

- Use **ES modules** (`import` / `export`) unless CommonJS is required
- Prefer `const` over `let`; avoid `var`
- Use `async/await` over raw Promise chains
- Name files in `kebab-case.js` and functions in `camelCase`
- Use `PascalCase` for classes and constructors
- Keep functions small and single-purpose
- Add JSDoc comments only for non-obvious public APIs

### Formatting

- 2-space indentation
- Single quotes for strings
- Trailing commas in multi-line objects and arrays
- Semicolons at statement ends

## Conventional Commits

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

[optional body]
```

### Types

| Type | When to use |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding or updating tests |
| `chore` | Maintenance tasks (deps, config) |

### Examples

```
feat(auth): add JWT token validation
fix(api): handle null response from upstream service
docs(readme): update installation instructions
chore(deps): upgrade node to v20
```

## Folder Organization

```
src/
├── index.js          # Entry point — keep minimal
├── routes/           # HTTP route handlers
├── services/         # Business logic
├── utils/            # Pure helper functions
└── config/           # Configuration and constants

tests/
├── unit/             # Isolated function tests
└── integration/      # End-to-end or API tests
```

### Rules

- One module per file; one primary export per module
- Business logic lives in `services/`, not in route handlers
- Shared utilities go in `utils/` — no business logic there
- Configuration is centralized in `config/` or `.env`

## AI-Assisted Development Best Practices

### Before Writing Code

1. Read existing files in the target directory before generating new code
2. Match the project's naming, import style, and patterns
3. Ask for clarification when requirements are ambiguous

### During Development

- **Minimize scope** — change only what the task requires
- **Reuse existing code** — extend functions and modules rather than duplicating
- **Avoid over-engineering** — no premature abstractions or unnecessary error handling
- **Review AI output** — always read and understand generated code before committing
- **Verify before committing** — run the application, execute relevant tests, and confirm linter output passes; code that looks correct can still fail at runtime

### Prompting Tips

- Reference specific files and line numbers when asking for changes
- Describe the desired behavior, not just the implementation
- Request tests alongside feature code when appropriate
- Ask for explanations of unfamiliar patterns

### What Not to Do

- Do not commit secrets, API keys, or `.env` files
- Do not add dependencies without justification
- Do not refactor unrelated code in the same commit
- Do not skip reading linter output after edits

## Git Workflow

1. Create a feature branch from `main`
2. Make focused commits with conventional messages
3. Open a pull request with a clear summary and test plan
4. Squash or rebase only when explicitly requested
