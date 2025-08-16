import { FeatureManifest, FeatureManifestSchema } from "./feature-manifest";
import path from "path";
import fs from "fs";
import semver from "semver";
import { z } from "zod"; // Added this line

export interface RegisteredFeature extends FeatureManifest {
  isValid: boolean;
  validationErrors?: string[];
}

const FEATURES_DIR = path.join(process.cwd(), "src", "features");

export async function loadAndValidateFeatures(hostVersion: string): Promise<RegisteredFeature[]> {
  const registeredFeatures: RegisteredFeature[] = [];

  if (!fs.existsSync(FEATURES_DIR)) {
    console.warn(`Features directory not found at ${FEATURES_DIR}. No features to load.`);
    return [];
  }

  const featureNames = fs.readdirSync(FEATURES_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const featureName of featureNames) {
    const manifestPath = path.join(FEATURES_DIR, featureName, "manifest.ts");
    if (!fs.existsSync(manifestPath)) {
      console.warn(`Skipping ${featureName}: manifest.ts not found.`);
      continue;
    }

    try {
      const module = await import(manifestPath);
      const manifest = module.manifest;

      const parsedManifest = FeatureManifestSchema.parse(manifest);

      let isValid = true;
      const validationErrors: string[] = [];

      // Semver compatibility check
      if (!semver.satisfies(hostVersion, parsedManifest.hostVersionRange)) {
        isValid = false;
        validationErrors.push(
          `Host version ${hostVersion} is not compatible with feature ${featureName} (requires ${parsedManifest.hostVersionRange}).`
        );
      }

      registeredFeatures.push({
        ...parsedManifest,
        isValid,
        validationErrors: validationErrors.length > 0 ? validationErrors : undefined,
      });

    } catch (error) {
      console.error(`Error loading or validating manifest for feature \'${featureName}\':`);
      if (error instanceof z.ZodError) {
        registeredFeatures.push({
          name: featureName,
          version: "unknown",
          hostVersionRange: "unknown",
          routes: [],
          featureFlag: "unknown",
          capabilities: [],
          isValid: false,
          validationErrors: error.errors.map(err => `${err.path.join(".")}: ${err.message}`),
        });
        error.errors.forEach(err => {
          console.error(`  - ${err.path.join(".")}: ${err.message}`);
        });
      } else {
        registeredFeatures.push({
          name: featureName,
          version: "unknown",
          hostVersionRange: "unknown",
          routes: [],
          featureFlag: "unknown",
          capabilities: [],
          isValid: false,
          validationErrors: [error instanceof Error ? error.message : String(error)],
        });
        console.error(`  - ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }
  return registeredFeatures;
}

// Example usage (for development/testing)
// async function testRegistry() {
//   const hostVersion = "1.0.0"; // Replace with actual host version
//   const features = await loadAndValidateFeatures(hostVersion);
//   console.log("\n--- Registered Features ---");
//   features.forEach(feature => {
//     console.log(`Name: ${feature.name}, Version: ${feature.version}, Valid: ${feature.isValid}`);
//     if (feature.validationErrors) {
//       feature.validationErrors.forEach(err => console.log(`  Error: ${err}`));
//     }
//   });
// }
// testRegistry();


