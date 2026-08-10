export type CloudinaryImagePreset = 'hero' | 'card' | 'gallery' | 'thumbnail' | 'lqip';

const transformations: Record<CloudinaryImagePreset, string> = {
  hero: 'f_auto,q_auto:best,w_1920,c_fill,g_auto',
  card: 'f_auto,q_auto:good,w_900,c_fill,g_auto',
  gallery: 'f_auto,q_auto:good,w_1400,c_limit',
  thumbnail: 'f_auto,q_auto:eco,w_480,c_fill,g_auto',
  lqip: 'f_auto,q_1,w_50,e_blur:1000',
};

export function buildCloudinaryImageUrl(publicId: string, preset: CloudinaryImagePreset): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    return publicId;
  }

  if (publicId.startsWith('http://') || publicId.startsWith('https://')) {
    return publicId;
  }

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations[preset]}/${publicId}`;
}
