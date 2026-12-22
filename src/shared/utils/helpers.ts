const MIME_BY_EXT: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
};

const guessMimeFromUrl = (url: string): string => {
  const path = url.split('?')[0];
  const ext = path.split('.').pop()?.toLowerCase() ?? '';
  return MIME_BY_EXT[ext] || 'image/jpeg';
};

export const imageUrlToBase64 = async (url: string): Promise<string> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.status}`);

  const blob = await res.blob();

  // Use the real image type; fall back to the URL extension if the blob type is missing
  const mimeType = blob.type?.startsWith('image/')
    ? blob.type
    : guessMimeFromUrl(url);

  const dataUri = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

  const base64Data = dataUri.split(',')[1];
  return `data:${mimeType};base64,${base64Data}`;
};

export const formatPrice = (amount: number) => `₹${amount}`;
