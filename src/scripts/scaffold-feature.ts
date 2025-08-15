import fs from 'fs';
import path from 'path';

const featureName = process.argv[2];

if (!featureName) {
  console.error('Usage: pnpm scaffold:feature <feature-name>');
  process.exit(1);
}

const featureDir = path.join(__dirname, '..', 'features', featureName);

if (fs.existsSync(featureDir)) {
  console.error(`Error: Feature '${featureName}' already exists.`);
  process.exit(1);
}

console.log(`Scaffolding new feature: ${featureName}...`);

// Create main feature directory
fs.mkdirSync(featureDir, { recursive: true });

// Create subdirectories
fs.mkdirSync(path.join(featureDir, 'components'), { recursive: true });
fs.mkdirSync(path.join(featureDir, 'pages', 'api'), { recursive: true }); // or just 'api' depending on preference
fs.mkdirSync(path.join(featureDir, 'lib'), { recursive: true });
fs.mkdirSync(path.join(featureDir, 'prisma'), { recursive: true });
fs.mkdirSync(path.join(featureDir, 'scripts'), { recursive: true });
fs.mkdirSync(path.join(featureDir, 'public', 'downloads'), { recursive: true });
fs.mkdirSync(path.join(featureDir, 'demo'), { recursive: true });
fs.mkdirSync(path.join(featureDir, 'tests'), { recursive: true });
fs.mkdirSync(path.join(__dirname, '..', '..', 'api-contracts', featureName), { recursive: true });

// Create placeholder files
fs.writeFileSync(path.join(featureDir, 'manifest.ts'), `export const manifest = {
  name: "${featureName}",
  version: "0.1.0",
  hostVersionRange: "^1.0.0",
  routes: [{ path: "/features/${featureName}", title: "${featureName.charAt(0).toUpperCase() + featureName.slice(1)}" }],
  featureFlag: "FEATURE_${featureName.toUpperCase()}_ENABLED",
  capabilities: [],
  supportedExams: [],
  supportedLevels: [],
};
`);

fs.writeFileSync(path.join(featureDir, 'prisma', 'schema.prisma.block'), `// Add your Prisma models for ${featureName} here
// Example: model ${featureName}Item { id String @id @default(cuid()) }
`);

fs.writeFileSync(path.join(featureDir, 'scripts', 'seed.ts'), `// Seed script for ${featureName}
// Example: import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();
// async function main() { /* ... */ }
`);

fs.writeFileSync(path.join(__dirname, '..', '..', 'api-contracts', featureName, 'openapi.json'), `{
  "openapi": "3.0.0",
  "info": {
    "title": "${featureName} API",
    "version": "0.1.0"
  },
  "paths": {}
}
`);

fs.writeFileSync(path.join(featureDir, 'demo', 'index.tsx'), `import React from 'react';

const ${featureName.charAt(0).toUpperCase() + featureName.slice(1)}DemoPage: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">${featureName.charAt(0).toUpperCase() + featureName.slice(1)} Demo</h1>
      <p className="mb-4">This is a demo page for the ${featureName} feature.</p>
      {/* Add your demo components and logic here */}
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Perform Demo Action
      </button>
    </div>
  );
};

export default ${featureName.charAt(0).toUpperCase() + featureName.slice(1)}DemoPage;
`);

fs.writeFileSync(path.join(featureDir, 'tests', 'unit.test.ts'), `// Unit tests for ${featureName}
describe('${featureName} unit tests', () => {
  test('should pass', () => {
    expect(true).toBe(true);
  });
});
`);

console.log(`Feature '${featureName}' scaffolded successfully at ${featureDir}`);


