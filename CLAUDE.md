# Project Guidelines

## Project
- Personal mobile test automation project.
- React Native, Detox, TypeScript, Jest and GitHub Actions.
- Support Android and iOS.

## Security and Isolation
- Work only within the current detox-demo project.
- Never access other projects or business resources.
- Never modify global Git, Node.js, Java, PATH or system settings.
- Never access, change or expose credentials, tokens or secrets.
- Do not install dependencies or configure MCP servers without approval.
- Do not commit, push or create pull requests without approval.

## Automation Standards
- Follow the existing Page Object Model architecture.
- Prefer stable testID matchers over text and coordinates.
- Verify matchers against source code and the application.
- Keep tests independent, reusable and cross-platform.
- Avoid hardcoded waits.
- Preserve existing CI/CD configuration and test reporting.

## Working Process
- Analyze existing code before suggesting changes.
- Explain the implementation plan before editing.
- Request approval before modifications or command execution.
- Review changes and report actual test results.