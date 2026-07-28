/**
 * Transforms various image URLs (Google Drive, Dropbox, GitHub, etc.)
 * into direct embeddable image URLs that can be rendered in <img> tags.
 */
export function formatImageUrl(url: string | undefined | null): string {
  if (!url) return '';
  const trimmed = url.trim();

  // 1. Base64 or Blob or local paths
  if (trimmed.startsWith('data:') || trimmed.startsWith('blob:') || trimmed.startsWith('/')) {
    return trimmed;
  }

  // 2. Google Drive Links
  // Patterns:
  // - https://drive.google.com/file/d/1GPDhP3veILy34le7JZHTD7doJtweQc2H/view?usp=drive_link
  // - https://drive.google.com/open?id=1GPDhP3veILy34le7JZHTD7doJtweQc2H
  // - https://drive.google.com/uc?id=1GPDhP3veILy34le7JZHTD7doJtweQc2H
  // - https://lh3.googleusercontent.com/d/1GPDhP3veILy34le7JZHTD7doJtweQc2H
  if (trimmed.includes('drive.google.com') || trimmed.includes('docs.google.com') || trimmed.includes('googleusercontent.com')) {
    let fileId: string | null = null;

    const fileDMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileDMatch && fileDMatch[1]) {
      fileId = fileDMatch[1];
    } else {
      const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
      if (idParamMatch && idParamMatch[1]) {
        fileId = idParamMatch[1];
      } else {
        const lh3Match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (lh3Match && lh3Match[1]) {
          fileId = lh3Match[1];
        }
      }
    }

    if (fileId) {
      // Use lh3.googleusercontent.com CDN direct image stream which works cleanly in local & prod without referrer issues
      return `https://lh3.googleusercontent.com/d/${fileId}`;
    }
  }

  // 3. Dropbox Links
  if (trimmed.includes('dropbox.com')) {
    return trimmed
      .replace('www.dropbox.com', 'dl.dropboxusercontent.com')
      .replace('?dl=0', '')
      .replace('&dl=0', '');
  }

  // 4. GitHub Blob Links
  if (trimmed.includes('github.com') && trimmed.includes('/blob/')) {
    return trimmed
      .replace('github.com', 'raw.githubusercontent.com')
      .replace('/blob/', '/');
  }

  return trimmed;
}

/**
 * Compresses local uploaded images (from PC/Mobile file storage)
 * before converting to Base64 to prevent payload overflow (HTTP 413)
 * and ensure fast saving & rendering.
 */
export function compressImage(file: File, maxWidth = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type || !file.type.startsWith('image/')) {
      // Fallback if not standard image type
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Convert to web-optimized JPEG Base64
        const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedBase64);
      };
      img.onerror = () => resolve(e.target?.result as string);
      img.src = e.target?.result as string;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

