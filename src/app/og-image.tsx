import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * Shared Open Graph / Twitter card renderer. Used by the file-convention
 * routes (opengraph-image, twitter-image) so social previews stay on-brand
 * without shipping a binary asset.
 */
export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: "#14100d",
          backgroundImage:
            "radial-gradient(circle at 20% 10%, #5a1f0a 0%, transparent 55%)",
          color: "#f5e9d8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg,#e8662a,#e0a233)",
            }}
          />
          <div style={{ fontSize: 40, fontWeight: 800 }}>Backwoodeats</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 70,
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            {`${site.city}'s Favorite Late-Night Food Spot`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#c9b79c",
              maxWidth: 880,
            }}
          >
            Burgers · Wings · Loaded Fries · Real Potato Fries
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
          <span
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 999,
              background: "linear-gradient(135deg,#e8662a,#e0a233)",
              color: "#14100d",
              fontWeight: 700,
            }}
          >
            Order on Instagram
          </span>
          <span
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 999,
              border: "1px solid rgba(245,233,216,0.25)",
            }}
          >
            {`${site.hours.days} · 8PM–2AM`}
          </span>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
