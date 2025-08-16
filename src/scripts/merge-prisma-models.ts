import fs from 'fs';
import path from 'path';

const HOST_SCHEMA_PATH = path.join(__dirname, '..', '..', 'prisma', 'schema.prisma');
const FEATURES_DIR = path.join(__dirname, '..', 'features');

async function mergePrismaModels() {
  console.log('Starting Prisma model merge process...');

  if (!fs.existsSync(HOST_SCHEMA_PATH)) {
    console.error(`Error: Host schema.prisma not found at ${HOST_SCHEMA_PATH}`);
    process.exit(1);
  }

  let hostSchemaContent = fs.readFileSync(HOST_SCHEMA_PATH, 'utf-8');
  let modelsToAppend: string[] = [];

  // Remove previously appended plugin models to avoid duplicates and ensure clean merge
  // This regex is more robust to handle various content between the markers
  hostSchemaContent = hostSchemaContent.replace(/\n\n\/\/ --- Start Plugin Models ---\n[\s\S]*?\n\/\/ --- End Plugin Models ---\n/, '');

  if (!fs.existsSync(FEATURES_DIR)) {
    console.log(`No features directory found at ${FEATURES_DIR}. Nothing to merge.`);
    return;
  }

  const featureNames = fs.readdirSync(FEATURES_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const featureName of featureNames) {
    const pluginSchemaBlockPath = path.join(FEATURES_DIR, featureName, 'prisma', 'schema.prisma.block');

    if (fs.existsSync(pluginSchemaBlockPath)) {
      console.log(`Found schema.prisma.block for feature: ${featureName}`);
      const pluginBlockContent = fs.readFileSync(pluginSchemaBlockPath, 'utf-8').trim();

      // Extract only model definitions from the plugin block
      // This regex specifically looks for 'model' blocks
      const modelRegex = /(model\s+\w+\s*\{[^}]*\})/g;
      let match;
      let extractedModels: string[] = [];
      while ((match = modelRegex.exec(pluginBlockContent)) !== null) {
        extractedModels.push(match[1]);
      }

      if (extractedModels.length > 0) {
        const modelsBlock = extractedModels.join('\n\n');
        // Check if the exact block of models already exists in the host schema
        if (!hostSchemaContent.includes(modelsBlock)) {
          modelsToAppend.push(modelsBlock);
        } else {
          console.log(`  Skipping merge for ${featureName}: models already exist in host schema.`);
        }
      } else {
        console.log(`  No models found in schema.prisma.block for ${featureName}.`);
      }
    }
  }

  if (modelsToAppend.length > 0) {
    const separator = '\n\n// --- Start Plugin Models ---\n\n';
    const newContent = hostSchemaContent + separator + modelsToAppend.join('\n\n') + '\n\n// --- End Plugin Models ---\n';
    fs.writeFileSync(HOST_SCHEMA_PATH, newContent, 'utf-8');
    console.log('Successfully merged plugin models into schema.prisma.');
    console.log('Please run `pnpm prisma migrate dev` to apply changes to your database.');
  } else {
    console.log('No new plugin models to merge.');
  }
}

mergePrismaModels();


