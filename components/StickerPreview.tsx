"use client";

import { useRef, useState } from "react";
import { generateSquareSticker, generateRectangleSticker } from "@/lib/canvas";
import type { StickerData } from "@/types/ethfollow";

interface StickerPreviewProps {
  data: StickerData | null;
  qrCodeDataUrl?: string;
}

export default function StickerPreview({ data, qrCodeDataUrl }: StickerPreviewProps) {
  const squareRef = useRef<HTMLDivElement>(null);
  const rectangleRef = useRef<HTMLDivElement>(null);
  const [generating, setGenerating] = useState(false);

  const downloadSquare = async () => {
    if (!data) return;
    
    setGenerating(true);
    try {
      const dataUrl = await generateSquareSticker(data);
      const link = document.createElement("a");
      link.download = `${data.ensName}-square.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Error generating square sticker:", error);
      alert(`Failed to generate sticker: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setGenerating(false);
    }
  };

  const downloadRectangle = async () => {
    if (!data || !qrCodeDataUrl) return;
    
    setGenerating(true);
    try {
      const dataUrl = await generateRectangleSticker(data, qrCodeDataUrl);
      const link = document.createElement("a");
      link.download = `${data.ensName}-rectangle.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Error generating rectangle sticker:", error);
      alert(`Failed to generate sticker: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setGenerating(false);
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
            onClick={downloadSquare}
            disabled={generating}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {generating ? "Generating..." : "Download Square"}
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
            onClick={downloadRectangle}
            disabled={generating}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {generating ? "Generating..." : "Download Rectangle"}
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
                <h2 className="text-5xl font-medium mb-4 leading-tight">
                  {data.displayName || data.ensName}
                </h2>
                <p className="text-lg leading-relaxed line-clamp-3">
                  {data.description || "No description available"}
                </p>
              </div>

              {/* QR Code */}
              {qrCodeDataUrl && (
                <div className="flex-shrink-0 bg-white p-1">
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

