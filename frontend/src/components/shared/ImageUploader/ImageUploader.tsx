import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { AiOutlineDelete } from "react-icons/ai";

interface ImageUploaderProps {
  label?: string;
  value: File | null;
  onChange: (file: File | null) => void;
  maxSize?: number;
  existImage?: string;
  labelSmall?: string;
}

export default function ImageUploader({
  label = "Upload Image",
  value,
  onChange,
  maxSize = 1,
  existImage,
  labelSmall,
}: ImageUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file && file.size > maxSize * 1024 * 1024) {
        alert(`File size must be less than ${maxSize}MB`);
        return;
      }
      onChange(file);
    },
    [onChange, maxSize]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
  });

  return (
    <div className="w-full border rounded p-3">
      {label && (
        <label>
          {label} <small>{labelSmall}</small>
        </label>
      )}

      <div
        {...getRootProps()}
        className={`mt-2 sm:w-max border-2 border-dashed rounded-lg p-4 cursor-pointer transition 
          ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}`}
      >
        <input {...getInputProps()} />

        {!value && !existImage ? (
          <p className="text-gray-500 text-[13px] text-center">
            {isDragActive ? (
              "Drop the image here..."
            ) : (
              <div>
                <p>Drag & drop an image here</p> <p>or click to select</p>
              </div>
            )}
          </p>
        ) : (
          <div className="w-full relative mx-auto flex flex-col sm:flex-row justify-between items-center sm:gap-4">
            <img
              src={
                !value
                  ? import.meta.env.VITE_BACKEND_URL + existImage
                  : URL.createObjectURL(value)
              }
              alt="preview"
              className="w-28 object-cover rounded mb-2"
            />
            <div className="flex flex-col gap-1 sm:gap-2 items-center sm:items-end h-full">
              <p className="text-xs text-center bg-gray-100 rounded py-1 px-2 text-neutral w-max">
                {value && `${(value.size / 1024 / 1024).toFixed(2)}MB`}
              </p>

              <p className="text-xs text-center text-neutral/80">
                Click or Drag to change image
              </p>
            </div>

            {value && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(null);
                }}
                className="absolute -top-4 -right-4 bg-white p-1 rounded-full shadow hover:bg-red-100"
              >
                <AiOutlineDelete className="text-red-500 text-xl opacity-70 hover:opacity-100 duration-300" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
