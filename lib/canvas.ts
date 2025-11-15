import type { StickerData } from "@/types/ethfollow";

// Proxy external images through our API to avoid CORS issues
function getProxiedImageUrl(url: string): string {
  if (url.startsWith("data:")) {
    // Data URLs can be used directly
    return url;
  }
  // Use our proxy API route
  return `/api/proxy-image?url=${encodeURIComponent(url)}`;
}

// Load image through proxy
async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    // Use proxied URL for external images
    img.src = getProxiedImageUrl(src);
  });
}

export async function generateSquareSticker(
  data: StickerData
): Promise<string> {
  const canvas = document.createElement("canvas");
  canvas.width = 500;
  canvas.height = 500;
  const ctx = canvas.getContext("2d");
  
  if (!ctx) throw new Error("Could not get canvas context");

  try {
    // Load and draw avatar
    const avatarImg = await loadImage(data.avatar);
    ctx.drawImage(avatarImg, 0, 0, 500, 500);
  } catch (error) {
    console.error("Failed to load avatar:", error);
    // Draw gray background if image fails
    ctx.fillStyle = "#cccccc";
    ctx.fillRect(0, 0, 500, 500);
  }

  // Draw name overlay background
  ctx.fillStyle = "#333333";
  ctx.fillRect(0, 456, 500, 44); // Bottom bar

  // Draw name text
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 28px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  
  // Truncate text if too long
  let displayText = data.displayName || data.ensName;
  while (ctx.measureText(displayText).width > 480 && displayText.length > 0) {
    displayText = displayText.slice(0, -1);
  }
  if (displayText.length < (data.displayName || data.ensName).length) {
    displayText += "...";
  }
  
  ctx.fillText(displayText, 250, 478);

  return canvas.toDataURL("image/png");
}

export async function generateRectangleSticker(
  data: StickerData,
  qrCodeDataUrl: string
): Promise<string> {
  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 500;
  const ctx = canvas.getContext("2d");
  
  if (!ctx) throw new Error("Could not get canvas context");

  try {
    // Draw header background
    const headerImg = await loadImage(data.header);
    ctx.drawImage(headerImg, 0, 0, 1000, 500);
  } catch (error) {
    console.error("Failed to load header:", error);
    // Draw gray background if image fails
    ctx.fillStyle = "#cccccc";
    ctx.fillRect(0, 0, 1000, 500);
  }

  // Draw dark overlay
  ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
  ctx.fillRect(0, 0, 1000, 500);

  try {
    // Draw avatar (circular)
    const avatarImg = await loadImage(data.avatar);
    const avatarSize = 192;
    const avatarX = 80;
    const avatarY = 250;
    
    // Create circular clip
    ctx.save();
    ctx.beginPath();
    ctx.arc(avatarX, avatarY, avatarSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    
    // Draw avatar image
    ctx.drawImage(
      avatarImg,
      avatarX - avatarSize / 2,
      avatarY - avatarSize / 2,
      avatarSize,
      avatarSize
    );
    
    ctx.restore();
    
    // Draw white border around avatar
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(avatarX, avatarY, avatarSize / 2, 0, Math.PI * 2);
    ctx.stroke();
  } catch (error) {
    console.error("Failed to load avatar for rectangle:", error);
  }

  // Draw display name
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 60px Arial, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  
  let displayName = data.displayName || data.ensName;
  const maxWidth = 500;
  while (ctx.measureText(displayName).width > maxWidth && displayName.length > 0) {
    displayName = displayName.slice(0, -1);
  }
  
  ctx.fillText(displayName, 300, 180);

  // Draw description
  ctx.font = "24px Arial, sans-serif";
  const description = data.description || "No description available";
  const descLines = wrapText(ctx, description, maxWidth, 2);
  descLines.forEach((line, i) => {
    ctx.fillText(line, 300, 270 + i * 32);
  });

  // Draw QR code
  try {
    const qrImg = await loadImage(qrCodeDataUrl);
    // White background for QR
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(836, 170, 152, 152);
    // Draw QR code
    ctx.drawImage(qrImg, 840, 174, 144, 144);
  } catch (error) {
    console.error("Failed to load QR code:", error);
  }

  return canvas.toDataURL("image/png");
}

// Helper function to wrap text
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine + (currentLine ? " " : "") + word;
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
      
      if (lines.length >= maxLines) {
        break;
      }
    } else {
      currentLine = testLine;
    }
  }
  
  if (currentLine && lines.length < maxLines) {
    lines.push(currentLine);
  }
  
  // Add ellipsis to last line if we hit max lines
  if (lines.length === maxLines && words.length > lines.join(" ").split(" ").length) {
    lines[lines.length - 1] += "...";
  }

  return lines;
}

