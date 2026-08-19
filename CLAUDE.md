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

## Lessons Learned from FE-01

The FE-01 experiment compared vague and precise prompts for `src/utils/validate-url.js` on branches `fe-01-vague` and `fe-01-precise`. Both produced identical implementation code; the precise round differed only in test granularity and coverage. Apply these rules on future utilities and validators:

### Project Rules

1. **Write one focused unit test per input category.** For validators in `tests/unit/`, do not combine unrelated assertions in a single test (for example, empty strings, `null`, missing hostnames, and protocol rejection in one case). Follow the `fe-01-precise` pattern: separate tests for valid `http:`/`https:` URLs, protocol-less strings such as `example.com`, empty and whitespace-only input, path/query URLs, and missing hostnames like `http://` and `https://`.

2. **Test security-sensitive protocols explicitly in every public validation path.** When a utility rejects unsafe schemes such as `javascript:` by default, unit tests must assert that behavior for each exported function — not only `isValidUrl('javascript:alert(1)')` but also `parseUrl('javascript:alert(1)')` returning `null`. Default allowed protocols for URL utilities in this project are `http:` and `https:` unless `options.protocols` is specified.

3. **Run `npm test` after every implementation and fix failures before finishing.** Both FE-01 branches passed on the first run; treat a green test suite as a required verification step, not optional follow-up. Report the final pass/fail result when handing off work.

4. **Use precise prompts that list requirements, constraints, and verification steps.** A one-line prompt may produce working code, but it skipped cases the precise prompt caught (protocol-less input, isolated hostname failures, and `parseUrl` behavior for rejected schemes). When requesting AI-assisted work, specify the file paths (`src/utils/…`, `tests/unit/…`), exported function signatures, allowed protocols, edge cases to cover, and the command to verify (`npm test`).


## Lessons Learned from FE-01

- Important input categories must have focused tests rather than relying on one test that combines multiple behaviors.

- Security-sensitive URL protocol behavior must be explicitly defined and tested, with unsafe protocols rejected by default unless intentionally allowed.

- Every utility feature must be verified by running `npm test` after implementation, including both normal behavior and relevant edge cases.

- AI implementation prompts should specify target files, expected behavior, constraints, examples, and verification requirements before code generation begins.
