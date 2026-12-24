import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ResoNode — Malaysia's Dedicated Student Linux VPS Provider";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(path.join(process.cwd(), "public", "images", "rn-logo.png"));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "linear-gradient(135deg, #0b132a 0%, #101c3c 55%, #091024 100%)",
          color: "#f4f6fa",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <img
            src={logoSrc}
            alt="ResoNode"
            width={50}
            height={56}
            style={{ objectFit: "contain" }}
          />
          <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            ResoNode
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px", maxWidth: "960px" }}>
          <div
            style={{
              width: "72px",
              height: "4px",
              borderRadius: "4px",
              background: "#2dd4bf",
            }}
          />
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Malaysia&apos;s Dedicated Student VPS Provider
          </div>
          <div style={{ fontSize: "28px", color: "#bcc8da", lineHeight: 1.4 }}>
            Affordable Linux VPS from RM 7.50 / mo · Xeon Platinum · NVMe ZFS · MYR
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(196, 214, 255, 0.16)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <span>ResoNode Enterprise · Malaysia</span>
          <span style={{ color: "#2dd4bf" }}>www.resonode.net</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
