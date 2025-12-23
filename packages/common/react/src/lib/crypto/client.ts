// Compute the checksum of a File (Blob). This function is client-only
export async function calculateSHA256(blob: Blob): Promise<string> {
  if (typeof window === "undefined" || !window.crypto?.subtle) {
    throw new Error("Crypto API is not available in this environment");
  }
  const uint8Array = new Uint8Array(await blob.arrayBuffer());
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", uint8Array);
  const hashArray = Array.from(new Uint8Array(hashBuffer));

  return hashArray.map((h) => h.toString(16).padStart(2, "0")).join("");
}
