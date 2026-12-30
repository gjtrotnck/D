import { useState, useCallback } from 'react';

const STORAGE_KEY = 'valesia_archive_custom_images_v1';

export type CustomImageMap = Record<string, string>;

function loadFromStorage(): CustomImageMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveToStorage(map: CustomImageMap): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

/**
 * Downscales large uploaded image files onto an offscreen canvas so they
 * fit reliably inside browser localStorage without losing portrait clarity.
 */
function compressImageFile(file: File, maxDimension = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('이미지 파일을 읽는 중 오류가 발생했습니다.'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => reject(new Error('올바른 이미지 형식이 아닙니다.'));
      img.onload = () => {
        const { width, height } = img;
        let targetW = width;
        let targetH = height;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            targetW = maxDimension;
            targetH = Math.round((height / width) * maxDimension);
          } else {
            targetH = maxDimension;
            targetW = Math.round((width / height) * maxDimension);
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function useCustomImages() {
  const [images, setImages] = useState<CustomImageMap>(() => loadFromStorage());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const uploadImage = useCallback(async (slotKey: string, file: File) => {
    setErrorMessage(null);
    if (!file.type.startsWith('image/')) {
      setErrorMessage('이미지 파일(PNG, JPG, WEBP 등)만 등록할 수 있습니다.');
      return false;
    }
    try {
      const maxDim = slotKey === 'map:edelhafen' ? 1600 : 1000;
      const compressed = await compressImageFile(file, maxDim, 0.8);
      let saved = false;
      setImages((prev) => {
        const next = { ...prev, [slotKey]: compressed };
        saved = saveToStorage(next);
        if (!saved) {
          return prev;
        }
        return next;
      });
      if (!saved) {
        setErrorMessage('브라우저 저장 공간이 부족합니다. 일부 이미지를 초기화하거나 더 작은 파일을 사용해 주세요.');
        return false;
      }
      return true;
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '이미지 등록에 실패했습니다.');
      return false;
    }
  }, []);

  const removeImage = useCallback((slotKey: string) => {
    setErrorMessage(null);
    setImages((prev) => {
      const next = { ...prev };
      delete next[slotKey];
      saveToStorage(next);
      return next;
    });
  }, []);

  const resetAllImages = useCallback(() => {
    setErrorMessage(null);
    setImages({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const clearError = useCallback(() => setErrorMessage(null), []);

  return {
    images,
    uploadImage,
    removeImage,
    resetAllImages,
    errorMessage,
    clearError,
  };
}
