import React, { useRef, useState } from 'react';
import { Loader2, Upload, X } from 'lucide-react';
import { Language } from '../types/portfolio';
import { compressImageFile, isSafeImageDataUrl } from '../lib/imageUpload';
import { isSafeImageSrc } from '../lib/firebase';

interface ImageUploadButtonProps {
  lang: Language;
  value: string;
  onChange: (nextUrl: string) => void;
  disabled?: boolean;
  compact?: boolean;
}

export const ImageUploadButton: React.FC<ImageUploadButtonProps> = ({
  lang,
  value,
  onChange,
  disabled = false,
  compact = false,
}) => {
  const isRtl = lang === 'ar';
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const isUploadedData = isSafeImageDataUrl(value);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset input so re-selecting the same image triggers onChange
    e.target.value = '';
    if (!file) return;

    setErrorMsg('');
    setCompressing(true);
    try {
      const compressed = await compressImageFile(file);
      onChange(compressed);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'FILE_TOO_LARGE' || code === 'STILL_TOO_LARGE') {
        setErrorMsg(
          isRtl
            ? 'حجم الصورة كبير جداً، يرجى اختيار صورة أصغر.'
            : 'Image is too large. Please pick a smaller photo.'
        );
      } else if (code === 'INVALID_TYPE' || code === 'SVG_NOT_ALLOWED') {
        setErrorMsg(
          isRtl
            ? 'يرجى اختيار صورة بصيغة JPG أو PNG أو WebP.'
            : 'Please select a JPG, PNG, or WebP image.'
        );
      } else {
        setErrorMsg(
          isRtl
            ? 'تعذرت قراءة هذه الصورة، جرّب صورة أخرى.'
            : 'Could not process this image. Please try another photo.'
        );
      }
    } finally {
      setCompressing(false);
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={disabled || compressing}
          onClick={() => inputRef.current?.click()}
          className={`inline-flex items-center justify-center gap-2 border border-[#123C32]/30 bg-[#F5F0E6] text-[#123C32] hover:border-[#B99A62] hover:bg-[#ECE5D8] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs sm:text-sm font-medium'
          }`}
        >
          {compressing ? (
            <Loader2 size={compact ? 13 : 15} className="animate-spin" />
          ) : (
            <Upload size={compact ? 13 : 15} />
          )}
          <span>
            {compressing
              ? isRtl
                ? 'جارٍ تجهيز الصورة...'
                : 'Preparing photo...'
              : isRtl
              ? 'رفع صورة من الجهاز'
              : 'Upload from device'}
          </span>
        </button>

        {isSafeImageSrc(value) && (
          <div className="flex items-center gap-2 border border-[#123C32]/15 bg-[#F5F0E6] p-1">
            <img
              src={isSafeImageSrc(value)}
              alt=""
              className={`${compact ? 'h-7 w-7' : 'h-9 w-9'} object-cover bg-[#191D1B]`}
            />
            {isUploadedData && !compact && (
              <span className="text-[11px] text-[#123C32] px-1">
                {isRtl ? 'جاهزة للحفظ' : 'Ready to save'}
              </span>
            )}
            <button
              type="button"
              disabled={disabled || compressing}
              onClick={() => onChange('')}
              aria-label={isRtl ? 'إزالة الصورة' : 'Remove image'}
              className="p-1 text-[#777B78] hover:text-red-700 cursor-pointer disabled:opacity-60"
            >
              <X size={13} />
            </button>
          </div>
        )}
      </div>

      {errorMsg && <p className="text-[11px] text-red-700">{errorMsg}</p>}
    </div>
  );
};
