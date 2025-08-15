interface StorageAdapter {
  uploadFile(filePath: string, destinationPath: string, options?: { isPublic?: boolean }): Promise<string>;
  downloadFile(filePath: string, localPath: string): Promise<void>;
  deleteFile(filePath: string): Promise<void>;
  getSignedUrl(filePath: string, expiresInSeconds: number): Promise<string>;
}

// Local File System Storage Adapter Implementation
// This is a simplified version for local development/testing.
// In a production environment, you would handle file paths more robustly
// and ensure proper security for file access.
class LocalFSStorageAdapter implements StorageAdapter {
  private baseDir: string;

  constructor(baseDir: string) {
    this.baseDir = baseDir;
    // Ensure the base directory exists
    if (!require("fs").existsSync(baseDir)) {
      require("fs").mkdirSync(baseDir, { recursive: true });
    }
  }

  async uploadFile(filePath: string, destinationPath: string): Promise<string> {
    const fs = require("fs");
    const path = require("path");
    const fullDestinationPath = path.join(this.baseDir, destinationPath);
    const dir = path.dirname(fullDestinationPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.copyFileSync(filePath, fullDestinationPath);
    console.log(`LocalFSStorageAdapter: Uploaded ${filePath} to ${fullDestinationPath}`);
    return fullDestinationPath; // Return local path as URL for simplicity
  }

  async downloadFile(filePath: string, localPath: string): Promise<void> {
    const fs = require("fs");
    const path = require("path");
    const fullSourcePath = path.join(this.baseDir, filePath);
    fs.copyFileSync(fullSourcePath, localPath);
    console.log(`LocalFSStorageAdapter: Downloaded ${fullSourcePath} to ${localPath}`);
  }

  async deleteFile(filePath: string): Promise<void> {
    const fs = require("fs");
    const path = require("path");
    const fullPath = path.join(this.baseDir, filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      console.log(`LocalFSStorageAdapter: Deleted ${fullPath}`);
    }
  }

  async getSignedUrl(filePath: string, expiresInSeconds: number): Promise<string> {
    console.warn("LocalFSStorageAdapter: getSignedUrl not truly implemented. Returning direct path.");
    // In a real scenario, this would generate a temporary, signed URL.
    // For local FS, we just return the direct path.
    return path.join(this.baseDir, filePath);
  }
}

// S3-compatible Storage Adapter Abstraction (Placeholder)
// This class would be implemented to interact with S3-compatible services
// like AWS S3, DigitalOcean Spaces, MinIO, etc., using their respective SDKs.
class S3CompatibleStorageAdapter implements StorageAdapter {
  constructor() {
    console.warn("S3CompatibleStorageAdapter: This is a placeholder. Real implementation requires AWS SDK or similar.");
  }

  async uploadFile(filePath: string, destinationPath: string, options?: { isPublic?: boolean }): Promise<string> {
    console.log(`S3CompatibleStorageAdapter: Simulating upload of ${filePath} to ${destinationPath}`);
    // Simulate S3 URL
    return `https://your-s3-bucket.s3.amazonaws.com/${destinationPath}`;
  }

  async downloadFile(filePath: string, localPath: string): Promise<void> {
    console.log(`S3CompatibleStorageAdapter: Simulating download of ${filePath} to ${localPath}`);
  }

  async deleteFile(filePath: string): Promise<void> {
    console.log(`S3CompatibleStorageAdapter: Simulating deletion of ${filePath}`);
  }

  async getSignedUrl(filePath: string, expiresInSeconds: number): Promise<string> {
    console.log(`S3CompatibleStorageAdapter: Simulating signed URL for ${filePath}`);
    return `https://your-s3-bucket.s3.amazonaws.com/${filePath}?AWSAccessKeyId=...&Expires=...&Signature=...`;
  }
}

// Export a default storage adapter based on environment or configuration
// For development, we might use LocalFSStorageAdapter
// For production, we would typically use S3CompatibleStorageAdapter

// For now, let's export a simple local FS adapter for demonstration.
// In a real app, you'd have a factory or configuration to choose the adapter.
const storageAdapter: StorageAdapter = new LocalFSStorageAdapter(process.env.LOCAL_STORAGE_DIR || path.join(process.cwd(), "data", "uploads"));

export default storageAdapter;


