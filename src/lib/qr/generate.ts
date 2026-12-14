import QRCode from "qrcode";

export async function generateQrDataUrl(payload: string): Promise<string> {
  return QRCode.toDataURL(payload, {
    width: 320,
    margin: 2,
    color: {
      dark: "#244D38",
      light: "#FFFFFF",
    },
    errorCorrectionLevel: "M",
  });
}
