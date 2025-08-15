import { z } from 'zod';

export const FeatureManifestSchema = z.object({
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

export type FeatureManifest = z.infer<typeof FeatureManifestSchema>;


