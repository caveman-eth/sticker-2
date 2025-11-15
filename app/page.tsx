"use client";

import { useState } from "react";
import EnsInputForm from "@/components/EnsInputForm";
import StickerPreview from "@/components/StickerPreview";
import { fetchEnsDetails } from "@/lib/api";
import { generateQRCode } from "@/lib/qr";
import type { StickerData } from "@/types/ethfollow";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [stickerData, setStickerData] = useState<StickerData | null>(null);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [error, setError] = useState("");

  const handleSubmit = async (ensName: string) => {
    setLoading(true);
    setError("");
    setStickerData(null);
    setQrCodeDataUrl("");

    try {
      // Fetch ENS details from EthFollow API
      const data = await fetchEnsDetails(ensName);

      // Generate QR code
      const qrCode = await generateQRCode(ensName);

      // Prepare sticker data
      const sticker: StickerData = {
        ensName: data.ens.name,
        displayName: data.ens.records.name,
        avatar: data.ens.records.avatar,
        header: data.ens.records.header,
        description: data.ens.records.description,
      };

      setStickerData(sticker);
      setQrCodeDataUrl(qrCode);
    } catch (err) {
      console.error("Error fetching ENS data:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to fetch ENS data. Please check the name and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-3">ENS Sticker Generator</h1>
          <p className="text-gray-600 text-lg">
            Generate printable stickers from ENS profiles
          </p>
        </div>

        {/* Input Form */}
        <div className="mb-12">
          <EnsInputForm onSubmit={handleSubmit} loading={loading} />
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading ENS data...</p>
          </div>
        )}

        {/* Sticker Preview */}
        {!loading && (
          <StickerPreview data={stickerData} qrCodeDataUrl={qrCodeDataUrl} />
        )}
      </div>
    </main>
  );
}

