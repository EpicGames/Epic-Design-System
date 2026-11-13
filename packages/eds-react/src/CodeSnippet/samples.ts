export const sampleReact = `import React, { useState } from 'react';
import { Button, Text, Card } from '@epicgames/eds-react';

interface User {
  id: string;
  name: string;
  email: string;
}

const UserCard: React.FC<{ user: User }> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Card>
      <Text variant="heading-large">{user.name}</Text>
      <Text variant="body">{user.email}</Text>
      <Button
        variant="secondary"
        onClick={() => setIsEditing(!isEditing)}
      >
        {isEditing ? 'Save' : 'Edit'}
      </Button>
    </Card>
  );
};`;

export const sampleTypeScript = `interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
}

class UserService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async fetchUser(id: number): Promise<User> {
    const response = await fetch(\`\${this.baseUrl}/users/\${id}\`);
    return response.json();
  }

  validateUser(user: Partial<User>): user is User {
    return !!(user.id && user.name && user.email);
  }
}`;

export const sampleBash = `#!/bin/bash

# EDS Build Script
set -e

echo "🚀 Building Epic Design System..."

# Install dependencies
pnpm install --frozen-lockfile

# Run checks
pnpm lint
pnpm typecheck

# Build packages
pnpm build:eds-package

echo "✅ Build completed successfully!"`;

export const sampleMarkdown = `# Epic Design System

A **design system** for consistent user interfaces.

## Features

- ✅ **Accessible** - WCAG 2.1 compliant
- ✅ **Consistent** - Unified design tokens
- ✅ **Developer-friendly** - TypeScript support

## Quick Start

\`\`\`bash
npm install @epicgames/eds-react
\`\`\`

\`\`\`tsx
import { Button, Card } from '@epicgames/eds-react';

function App() {
  return (
    <Card>
      <Button variant="cta">Get Started</Button>
    </Card>
  );
}
\`\`\``;
