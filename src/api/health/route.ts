import { NextResponse } from 'next/server';
import { loadAndValidateFeatures } from '@/core/sdk/feature-registry';

// Define the current host version
const HOST_VERSION = "1.0.0"; // This should ideally come from package.json or a build config

export async function GET() {
  try {
    const registeredFeatures = await loadAndValidateFeatures(HOST_VERSION);

    const featuresInfo = registeredFeatures.map(feature => ({
      name: feature.name,
      version: feature.version,
      hostVersionRange: feature.hostVersionRange,
      isValid: feature.isValid,
      validationErrors: feature.validationErrors,
      // Optionally include feature flags, capabilities, etc.
    }));

    return NextResponse.json({
      status: "ok",
      hostVersion: HOST_VERSION,
      registeredFeatures: featuresInfo,
      message: "Host is up and running."
    });
  } catch (error) {
    console.error("Error in /api/health:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to retrieve health information.", error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}


