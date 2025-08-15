import { z } from 'zod';
import path from 'path';
import fs from 'fs';

// Define the Zod schema for the FeatureManifest contract
const FeatureManifestSchema = z.object({
  name: z.string().min(1, 'Feature name cannot be empty.'),
  version: z.string().regex(/^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.]+)?$/, 'Invalid semver format for version.'),
  hostVersionRange: z.string().min(1, 'Host version range cannot be empty.'),
  routes: z.array(z.object({
    path: z.string().min(1, 'Route path cannot be empty.'),
    title: z.string().min(1, 'Route title cannot be empty.'),
  })).min(1, 'At least one route must be defined.'),
  featureFlag: z.string().min(1, 'Feature flag cannot be empty.'),
  capabilities: z.array(z.string()).optional(),
  supportedExams: z.array(z.enum(['GOETHE', 'TELC', 'OSD'])).optional(),
  supportedLevels: z.array(z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])).optional(),
});

async function validateFeatures() {
  const featuresDir = path.join(__dirname, '..', 'features');
  let allValid = true;

  if (!fs.existsSync(featuresDir)) {
    console.warn(`Warning: Features directory not found at ${featuresDir}. No features to validate.`);
    return;
  }

  const featureNames = fs.readdirSync(featuresDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const featureName of featureNames) {
    const manifestPath = path.join(featuresDir, featureName, 'manifest.ts');
    if (!fs.existsSync(manifestPath)) {
      console.warn(`Skipping ${featureName}: manifest.ts not found.`);
      continue;
    }

    try {
      // Dynamically import the manifest.ts file
      // Using a timestamp to bust cache in development, though not strictly necessary for CI
      const module = await import(manifestPath + `?update=${Date.now()}`);
      const manifest = module.manifest;

      FeatureManifestSchema.parse(manifest);
      console.log(`✅ Manifest for feature '${featureName}' is valid.`);
    } catch (error) {
      allValid = false;
      console.error(`❌ Manifest for feature '${featureName}' is INVALID:`);
      if (error instanceof z.ZodError) {
        error.errors.forEach(err => {
          console.error(`  - ${err.path.join('.')}: ${err.message}`);
        });
      } else {
        console.error(`  - ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }

  if (!allValid) {
    console.error('\nValidation failed for one or more feature manifests.');
    process.exit(1);
  } else {
    console.log('\nAll feature manifests are valid.');
  }
}

validateFeatures();


