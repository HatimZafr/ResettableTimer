# Contributing to Resettable Timer Node

Thank you for your interest in contributing! This document provides guidelines for contributing to the Resettable Timer node for n8n.

## Development Setup

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/your-username/n8n-nodes-resettabletimer.git
   cd n8n-nodes-resettabletimer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the node:
   ```bash
   npm run build
   ```

4. Test locally:
   ```bash
   N8N_CUSTOM_EXTENSIONS=$PWD/dist n8n start
   ```

## Code Style

- Follow the existing code style and patterns
- Use TypeScript for type safety
- Use proper naming conventions (camelCase for variables, PascalCase for classes)
- Add comments for complex logic
- Follow n8n node development best practices

## Project Structure

```
n8n-nodes-resettabletimer/
├── credentials/           # Credential definitions (if needed)
├── nodes/               # Node implementations
│   └── ResettableTimer/
│       └── ResettableTimer.node.ts
├── examples/            # Example workflows
│   ├── basic-debounce.json
│   ├── user-idle-detection.json
│   ├── batch-processing.json
│   └── notification-delay.json
├── package.json
├── tsconfig.json
└── README.md
```

## Testing

Before submitting a pull request:

1. Run linter:
   ```bash
   npm run lint
   ```

2. Fix any linting errors:
   ```bash
   npm run lint:fix
   ```

3. Build successfully:
   ```bash
   npm run build
   ```

4. Test manually in n8n:
   - Import example workflows
   - Test various configurations
   - Verify timer behavior

5. Run through test scenarios in [TESTING.md](TESTING.md)

## Submitting Changes

1. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and commit:
   ```bash
   git add .
   git commit -m "Add your feature"
   ```

3. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

4. Create a Pull Request with:
   - Clear description of changes
   - Related issue numbers
   - Testing done
   - Screenshots (if UI changes)

## Feature Ideas

Looking for ideas? Here are some potential features:

- [ ] Timer pause/resume functionality
- [ ] Countdown display in UI
- [ ] Timer state visualization
- [ ] Conditional restart (restart only on specific data)
- [ ] Multiple timers in one node
- [ ] Timer cancellation on specific conditions
- [ ] Webhook support for external timer control
- [ ] Timer presets

## Reporting Issues

When reporting issues, please include:

1. n8n version
2. Node version
3. Configuration used
4. Expected behavior
5. Actual behavior
6. Steps to reproduce
7. Screenshots or error logs (if applicable)

## Questions?

Feel free to:
- Open an issue for questions
- Start a discussion for ideas
- Reach out on n8n community forum

Thank you for contributing! 🎉
