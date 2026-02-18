export const parseSizeToBytes = (size: string | null): number => {
  if (!size) return 0;
  const num = parseFloat(size);
  if (size.includes("KB")) return num * 1024;
  if (size.includes("MB")) return num * 1024 * 1024;
  return num;
};

export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};
