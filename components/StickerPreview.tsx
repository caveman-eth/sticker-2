"use client";

import { useRef } from "react";
import html2canvas from "html2canvas";
import type { StickerData } from "@/types/ethfollow";

interface StickerPreviewProps {
  data: StickerData | null;
  qrCodeDataUrl?: string;
}

export default function StickerPreview({ data, qrCodeDataUrl }: StickerPreviewProps) {
  const squareRef = useRef<HTMLDivElement>(null);
  const rectangleRef = useRef<HTMLDivElement>(null);

  const downloadSticker = async (
    ref: React.RefObject<HTMLDivElement>,
    filename: string
  ) => {
    if (!ref.current) return;

    try {
      const canvas = await html2canvas(ref.current, {
        scale: 2, // Higher quality for printing
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true, // Enable CORS for external images
        allowTaint: true, // Allow cross-origin images
      });

      const link = document.createElement("a");
      link.download = filename;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      console.error("Error generating sticker:", error);
      alert("Failed to generate sticker image. Try again or check console for details.");
    }
  };

  if (!data) {
    return (
      <div className="text-center text-gray-500 py-12">
        <p>Enter an ENS name to generate stickers</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Square Sticker - 500x500 */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Square Sticker (500x500px)</h3>
          <button
            onClick={() => downloadSticker(squareRef, `${data.ensName}-square.png`)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
          >
            Download Square
          </button>
        </div>
        <div className="border-2 border-gray-300 inline-block">
          <div
            ref={squareRef}
            className="relative w-[500px] h-[500px] overflow-hidden"
          >
            {/* Avatar as img */}
            <img
              src={data.avatar}
              alt={data.ensName}
              className="w-full h-full object-cover"
            />
            {/* Name overlay at bottom - 30% larger */}
            <div className="absolute bottom-0 left-0 right-0 bg-[#333333] px-4 py-4">
              <p className="text-white text-center font-bold text-[1.75rem] truncate">
                {data.displayName || data.ensName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Rectangular Sticker - 1000x500 */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Rectangular Sticker (1000x500px)</h3>
          <button
            onClick={() =>
              downloadSticker(rectangleRef, `${data.ensName}-rectangle.png`)
            }
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
          >
            Download Rectangle
          </button>
        </div>
        <div className="border-2 border-gray-300 inline-block">
          <div
            ref={rectangleRef}
            className="relative w-[1000px] h-[500px] overflow-hidden"
          >
            {/* Header background as img */}
            <img
              src={data.header}
              alt="Header"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Content overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center px-10 gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <img
                  src={data.avatar}
                  alt={data.ensName}
                  className="w-48 h-48 rounded-full border-4 border-white object-cover"
                />
              </div>

              {/* Text content - Much larger for 50mm print width */}
              <div className="flex-1 text-white">
                <h2 className="text-5xl font-bold mb-4 leading-tight">
                  {data.displayName || data.ensName}
                </h2>
                <p className="text-xl leading-relaxed line-clamp-3">
                  {data.description || "No description available"}
                </p>
              </div>

              {/* QR Code */}
              {qrCodeDataUrl && (
                <div className="flex-shrink-0 bg-white p-2 rounded">
                  <img
                    src={qrCodeDataUrl}
                    alt="QR Code"
                    className="w-36 h-36"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

