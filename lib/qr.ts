import QRCode from "qrcode";

export async function generateQRCode(ensName: string): Promise<string> {
  const url = `https://efp.app/${ensName}`;
  
  // Generate QR code with minimal error correction (L = Low ~7%)
  const qrCodeDataUrl = await QRCode.toDataURL(url, {
    errorCorrectionLevel: "L",
    margin: 1,
    width: 150, // Small size for compact sticker
  });

  return qrCodeDataUrl;
}

