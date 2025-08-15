import { loadAndValidateFeatures } from "@/core/sdk/feature-registry";
import fs from "fs";
import path from "path";

// Mock the fs module to control which features are "found"
jest.mock("fs");
const mockedFs = fs as jest.Mocked<typeof fs>;

// Mock the dynamic import of manifest.ts files
jest.mock("../../src/features/valid-feature/manifest.ts", () => ({
  manifest: {
    name: "valid-feature",
    version: "1.0.0",
    hostVersionRange: "^1.0.0",
    routes: [{ path: "/valid", title: "Valid Feature" }],
    featureFlag: "VALID_FEATURE_ENABLED",
  },
}), { virtual: true });

jest.mock("../../src/features/invalid-feature/manifest.ts", () => ({
  manifest: {
    name: "invalid-feature",
    version: "1.0.0",
    // Missing hostVersionRange
    routes: [], // Invalid: must have at least one route
    featureFlag: "INVALID_FEATURE_ENABLED",
  },
}), { virtual: true });

jest.mock("../../src/features/incompatible-feature/manifest.ts", () => ({
  manifest: {
    name: "incompatible-feature",
    version: "1.0.0",
    hostVersionRange: "^2.0.0", // Incompatible with host v1.0.0
    routes: [{ path: "/incompatible", title: "Incompatible Feature" }],
    featureFlag: "INCOMPATIBLE_FEATURE_ENABLED",
  },
}), { virtual: true });

describe("Feature Registry", () => {
  beforeEach(() => {
    // Reset mocks before each test
    mockedFs.existsSync.mockClear();
    mockedFs.readdirSync.mockClear();
  });

  it("should load and validate a valid feature manifest", async () => {
    mockedFs.existsSync.mockReturnValue(true);
    mockedFs.readdirSync.mockReturnValue([ { name: "valid-feature", isDirectory: () => true } as fs.Dirent ]);

    const features = await loadAndValidateFeatures("1.0.0");

    expect(features).toHaveLength(1);
    expect(features[0].name).toBe("valid-feature");
    expect(features[0].isValid).toBe(true);
    expect(features[0].validationErrors).toBeUndefined();
  });

  it("should identify an invalid feature manifest", async () => {
    mockedFs.existsSync.mockReturnValue(true);
    mockedFs.readdirSync.mockReturnValue([ { name: "invalid-feature", isDirectory: () => true } as fs.Dirent ]);

    const features = await loadAndValidateFeatures("1.0.0");

    expect(features).toHaveLength(1);
    expect(features[0].name).toBe("invalid-feature");
    expect(features[0].isValid).toBe(false);
    expect(features[0].validationErrors).toBeDefined();
    expect(features[0].validationErrors).toContain("hostVersionRange: Required");
    expect(features[0].validationErrors).toContain("routes: Array must contain at least 1 element(s)");
  });

  it("should identify an incompatible feature based on host version", async () => {
    mockedFs.existsSync.mockReturnValue(true);
    mockedFs.readdirSync.mockReturnValue([ { name: "incompatible-feature", isDirectory: () => true } as fs.Dirent ]);

    const features = await loadAndValidateFeatures("1.0.0");

    expect(features).toHaveLength(1);
    expect(features[0].name).toBe("incompatible-feature");
    expect(features[0].isValid).toBe(false);
    expect(features[0].validationErrors).toBeDefined();
    expect(features[0].validationErrors).toContain("Host version 1.0.0 is not compatible with feature incompatible-feature (requires ^2.0.0).");
  });

  it("should handle multiple features with mixed validity", async () => {
    mockedFs.existsSync.mockReturnValue(true);
    mockedFs.readdirSync.mockReturnValue([
      { name: "valid-feature", isDirectory: () => true } as fs.Dirent,
      { name: "invalid-feature", isDirectory: () => true } as fs.Dirent,
    ]);

    const features = await loadAndValidateFeatures("1.0.0");

    expect(features).toHaveLength(2);
    const validFeature = features.find(f => f.name === "valid-feature");
    const invalidFeature = features.find(f => f.name === "invalid-feature");

    expect(validFeature?.isValid).toBe(true);
    expect(invalidFeature?.isValid).toBe(false);
  });

  it("should return an empty array if the features directory does not exist", async () => {
    mockedFs.existsSync.mockReturnValue(false);
    const features = await loadAndValidateFeatures("1.0.0");
    expect(features).toHaveLength(0);
  });
});


