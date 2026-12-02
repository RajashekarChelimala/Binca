import { v2 as cloudinary } from 'cloudinary';

function parseCloudinaryConfig() {
  if (
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  ) {
    return {
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    };
  }

  const rawUrl = process.env.CLOUDINARY_URL;
  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === 'cloudinary:' && parsed.hostname && parsed.username && parsed.password) {
        return {
          cloud_name: parsed.hostname,
          api_key: decodeURIComponent(parsed.username),
          api_secret: decodeURIComponent(parsed.password),
        };
      }
    } catch {
      // Invalid CLOUDINARY_URL format
    }
  }

  return { cloud_name: '', api_key: '', api_secret: '' };
}

// Configure Cloudinary from environment variables (supports CLOUDINARY_URL or individual vars)
const parsedConfig = parseCloudinaryConfig();
cloudinary.config({
  cloud_name: parsedConfig.cloud_name,
  api_key: parsedConfig.api_key,
  api_secret: parsedConfig.api_secret,
  secure: true,
});

export const isCloudinaryConfigured = (): boolean => {
  const cfg = parseCloudinaryConfig();
  return Boolean(cfg.cloud_name && cfg.api_key && cfg.api_secret);
};

export interface UploadResult {
  publicId: string;
  secureUrl: string;
  format: string;
  bytes: number;
  width: number;
  height: number;
}

/**
 * Upload a file buffer or base64 data to Cloudinary securely from the server
 */
export async function uploadToCloudinary(
  fileBase64OrBuffer: string | Buffer,
  folder: string = 'binca/products'
): Promise<UploadResult> {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary credentials are not configured in environment variables.');
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto',
        transformation: [{ quality: 'auto:good' }, { fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error('Upload to Cloudinary failed'));
        } else {
          resolve({
            publicId: result.public_id,
            secureUrl: result.secure_url,
            format: result.format || 'jpg',
            bytes: result.bytes || 0,
            width: result.width || 0,
            height: result.height || 0,
          });
        }
      }
    );

    if (Buffer.isBuffer(fileBase64OrBuffer)) {
      uploadStream.end(fileBase64OrBuffer);
    } else {
      // If base64 string
      const buffer = Buffer.from(
        fileBase64OrBuffer.replace(/^data:image\/\w+;base64,/, ''),
        'base64'
      );
      uploadStream.end(buffer);
    }
  });
}

/**
 * Delete an asset from Cloudinary
 */
export async function deleteFromCloudinary(publicId: string): Promise<boolean> {
  if (!isCloudinaryConfigured()) {
    console.warn('Cloudinary not configured. Skipping deletion of:', publicId);
    return false;
  }

  try {
    const res = await cloudinary.uploader.destroy(publicId);
    return res.result === 'ok';
  } catch (error) {
    console.error('Failed to delete asset from Cloudinary:', error);
    return false;
  }
}

/**
 * Generate an optimized responsive Cloudinary delivery URL
 */
export function getOptimizedImageUrl(
  publicIdOrUrl: string,
  options: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string | number;
  } = {}
): string {
  if (!publicIdOrUrl) return '';
  if (!publicIdOrUrl.includes('cloudinary.com') && !isCloudinaryConfigured()) {
    return publicIdOrUrl; // external or local path
  }

  const { width, height, crop = 'fill', quality = 'auto' } = options;

  if (publicIdOrUrl.startsWith('http')) {
    // If it's already a full cloudinary URL, inject transformations
    if (publicIdOrUrl.includes('res.cloudinary.com')) {
      const transformParts: string[] = ['f_auto', `q_${quality}`];
      if (width) transformParts.push(`w_${width}`);
      if (height) transformParts.push(`h_${height}`);
      if (crop) transformParts.push(`c_${crop}`);
      return publicIdOrUrl.replace('/upload/', `/upload/${transformParts.join(',')}/`);
    }
    return publicIdOrUrl;
  }

  return cloudinary.url(publicIdOrUrl, {
    width,
    height,
    crop,
    quality,
    fetch_format: 'auto',
    secure: true,
  });
}
