import { WishData } from "../types";

export function parseWishData(jsonString: string): WishData | null {
  try {
    const data = JSON.parse(jsonString);
    
    // Validate required fields
    if (!data.code || !data.unionid || !data.gachaData) {
      throw new Error("Missing required fields");
    }
    
    return data as WishData;
  } catch (error) {
    console.error("Failed to parse wish data:", error);
    return null;
  }
}

export function validateWishData(data: any): data is WishData {
  return (
    typeof data === "object" &&
    typeof data.code === "string" &&
    typeof data.unionid === "string" &&
    typeof data.gachaData === "object" &&
    typeof data.gachaData.all === "object" &&
    typeof data.gachaData.role === "object"
  );
}
