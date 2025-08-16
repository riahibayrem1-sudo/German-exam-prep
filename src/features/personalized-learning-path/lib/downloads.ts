import { generateAudio } from "./tts";

// This file contains utilities for handling various downloads within the plugin.

interface DownloadableItem {
  type: "audio" | "csv" | "apkg";
  data: any; // The data needed to generate the downloadable content
  filename: string;
  userId: string;
}

/**
 * Generates a downloadable resource and returns its URL.
 * @param item The item to be downloaded.
 * @returns A promise that resolves to the URL of the generated download.
 */
export async function generateDownload(item: DownloadableItem): Promise<string> {
  switch (item.type) {
    case "audio":
      // Assuming item.data contains text and ttsConfig
      const { text, ttsConfig } = item.data;
      const audioResult = await generateAudio(text, item.userId, ttsConfig);
      return audioResult.audioUrl;
    case "csv":
      // Placeholder for CSV generation logic
      console.log("Generating CSV for:", item.data);
      // In a real scenario, you would generate CSV content and save it to a file
      // For now, return a dummy URL
      return `/personalized-learning-path/downloads/${item.userId}/${Date.now()}/${item.filename}.csv`;
    case "apkg":
      // Placeholder for APKG generation logic (if feasible)
      console.log("Generating APKG for:", item.data);
      // For now, return a dummy URL
      return `/personalized-learning-path/downloads/${item.userId}/${Date.now()}/${item.filename}.apkg`;
    default:
      throw new Error("Unsupported download type");
  }
}

/**
 * Initiates a file download in the browser.
 * @param url The URL of the file to download.
 * @param filename The desired filename for the downloaded file.
 */
export function downloadFile(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}


