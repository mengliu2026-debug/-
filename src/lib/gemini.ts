import { Word } from "../types";

export async function getWordDetails(word: string) {
  try {
    const response = await fetch("/api/word-details", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ word }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch word details");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching word details:", error);
    return null;
  }
}
