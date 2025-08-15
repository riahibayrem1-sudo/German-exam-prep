import { z } from 'zod';

// Generic function to validate data against a Zod schema
export function validate<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; errors: z.ZodIssue[] } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  } else {
    return { success: false, errors: result.error.errors };
  }
}

// Function to sanitize string inputs (basic example)
export function sanitizeString(input: string): string {
  // Implement more robust sanitization based on context (e.g., HTML escaping for display)
  return input.trim();
}

// Example of a common schema for API request bodies
export const ApiRequestSchema = z.object({
  // Define common fields here, or extend this for specific endpoints
  id: z.string().optional(),
  name: z.string().min(1, "Name is required").max(255).optional(),
});

// Example of a standardized error response format
export interface StandardErrorResponse {
  error: {
    message: string;
    code: string;
    details?: any;
  };
}



