# AI-Assisted Development Workflow

## Experiment

For this experiment, I implemented a URL validation utility twice: once using a deliberately vague prompt and once using a detailed specification. The purpose was to compare AI output and the amount of human review required when the instructions became more precise.

## Round 1 — Vague Prompt

The Round 1 prompt was: “Add a URL validation utility to this project.” The AI independently decided the implementation structure, API, and tests. It created `src/utils/validate-url.js` and `tests/unit/validate-url.test.js`, with five tests. The implementation used Node.js's built-in URL API and passed the test suite.

## Round 2 — Precise Prompt

The second prompt specified the target files, project conventions, exact behavior, edge cases, test requirements, and a verification step. The AI produced the same implementation file, but expanded the tests from 5 to 11. The additional tests separately covered HTTP and HTTPS, invalid strings, empty and whitespace input, unsupported protocols, missing hostnames, path/query behavior, surrounding whitespace, custom protocols, and `javascript:` input.

## Comparison

The main difference was not the production implementation but the quality and specificity of verification. Round 1 grouped several behaviors into broader tests, while Round 2 created focused tests with clearer names and more direct mapping to the requirements. This made individual behaviors easier to verify and failures easier to diagnose.

The precise prompt also explicitly required the AI to run `npm test` and fix failures before considering the task complete. The final Round 2 result had 11 passing tests and no failures.

One weakness I caught in the AI-generated Round 1 work was that important edge cases were grouped together instead of being independently tested. This made it harder to confirm that each requirement was satisfied. The precise workflow addressed this by explicitly listing the required test scenarios.

This experiment showed that a detailed prompt does not always produce different production code, but it can significantly improve test coverage, reviewability, and confidence in the result. Going forward, I will use an explore-plan-code-verify workflow: inspect the repository, specify behavior and constraints, request tests, run the test suite, review the changes, and then commit.
