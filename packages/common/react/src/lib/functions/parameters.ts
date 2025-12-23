export function getClientFunctionName(functionId: string) {
  try {
    const base64 = functionId
      .replace(/-/g, "+") // Replace - with +
      .replace(/_/g, "/") // Replace _ with /
      .padEnd(functionId.length + ((4 - (functionId.length % 4)) % 4), "="); // Add padding
    const obj = JSON.parse(atob(base64));
    return (obj.export as string).split("_")[0];
  } catch {
    return functionId;
  }
}

export function getServerFunctionName(functionId: string) {
  try {
    const obj = JSON.parse(Buffer.from(functionId, "base64").toString());
    return (obj.export as string).split("_")[0];
  } catch {
    return functionId;
  }
}
