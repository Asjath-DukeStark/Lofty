const MAX_IMAGE_SIDE = 1280;

// Phone photos can exceed the server's upload limit, so shrink them to a JPEG first.
async function toUploadJpeg(imageDataUrl: string): Promise<string> {
  const img = new Image();
  img.src = imageDataUrl;
  await img.decode();
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85).split(',')[1];
}

export async function getBeautyAdvice(userQuery: string, imageDataUrl?: string): Promise<string> {
  try {
    const image = imageDataUrl ? await toUploadJpeg(imageDataUrl) : undefined;
    const response = await fetch('/api/beauty-advice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: userQuery, image }),
    });
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
    const { text } = await response.json();
    if (!text) throw new Error('Empty response');
    return text;
  } catch (error) {
    console.error('Beauty advice error:', error);
    return "I apologize, our digital concierge is temporarily resting. Please contact our salon directly for immediate assistance.";
  }
}
