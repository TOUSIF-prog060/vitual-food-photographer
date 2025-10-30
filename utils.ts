
export function dataUriToParts(dataURI: string): { base64: string; mimeType: string } {
  const [header, base64] = dataURI.split(',');
  const mimeTypeMatch = header.match(/:(.*?);/);
  
  if (!mimeTypeMatch || !mimeTypeMatch[1]) {
    throw new Error('Invalid data URI');
  }
  
  const mimeType = mimeTypeMatch[1];
  return { base64, mimeType };
}
