import { ImageResponse } from "next/og";

export const alt =
  "Kashif Ahmead — Full-Stack & Systems Developer | Next.js 16, TypeScript, C# .NET 10, MCP";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const GRID_COLS = Array.from({ length: 24 }, (_, i) => 596 + i * 24);
const GRID_ROWS = Array.from({ length: 19 }, (_, i) => 58 + i * 28);
const COMPASS_TICKS = Array.from({ length: 72 }, (_, i) => i * 5);

export default function OpenGraphImage() {
  const cx = 900;
  const cy = 315;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          position: "relative",
          backgroundColor: "#0A0A0C",
          color: "#F4F3EF",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Full-canvas architectural schematic SVG */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {/* Outer frame border */}
          <rect
            x="36"
            y="34"
            width="1128"
            height="562"
            fill="none"
            stroke="rgba(244, 243, 239, 0.34)"
            strokeWidth="1"
          />

          {/* Outer frame extension ticks & corner crosshairs */}
          {[
            [36, 34],
            [1164, 34],
            [36, 596],
            [1164, 596],
          ].map(([x, y], idx) => (
            <g key={`corner-${idx}`}>
              <line
                x1={x - 10}
                y1={y}
                x2={x + 10}
                y2={y}
                stroke="rgba(244, 243, 239, 0.65)"
                strokeWidth="1"
              />
              <line
                x1={x}
                y1={y - 10}
                x2={x}
                y2={y + 10}
                stroke="rgba(244, 243, 239, 0.65)"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Outer margin registration crosshairs */}
          {[
            [18, 18],
            [1182, 18],
            [18, 612],
            [1182, 612],
          ].map(([x, y], idx) => (
            <g key={`outer-${idx}`}>
              <line
                x1={x - 6}
                y1={y}
                x2={x + 6}
                y2={y}
                stroke="rgba(244, 243, 239, 0.45)"
                strokeWidth="1"
              />
              <line
                x1={x}
                y1={y - 6}
                x2={x}
                y2={y + 6}
                stroke="rgba(244, 243, 239, 0.45)"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Mid-edge guide ticks */}
          <line
            x1="600"
            y1="0"
            x2="600"
            y2="34"
            stroke="rgba(244, 243, 239, 0.25)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="315"
            x2="36"
            y2="315"
            stroke="rgba(244, 243, 239, 0.25)"
            strokeWidth="1"
          />
          <line
            x1="1164"
            y1="315"
            x2="1200"
            y2="315"
            stroke="rgba(244, 243, 239, 0.25)"
            strokeWidth="1"
          />

          {/* Top-right ruler ticks */}
          {Array.from({ length: 37 }, (_, i) => {
            const x = 954 + i * 5;
            const h = i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4;
            return (
              <line
                key={`tr-${i}`}
                x1={x}
                y1={28 - h}
                x2={x}
                y2="28"
                stroke="rgba(244, 243, 239, 0.35)"
                strokeWidth="1"
              />
            );
          })}

          {/* Bottom-left ruler ticks */}
          {Array.from({ length: 37 }, (_, i) => {
            const x = 66 + i * 5;
            const h = i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4;
            return (
              <line
                key={`bl-${i}`}
                x1={x}
                y1="602"
                x2={x}
                y2={602 + h}
                stroke="rgba(244, 243, 239, 0.35)"
                strokeWidth="1"
              />
            );
          })}

          {/* Right-side dot matrix */}
          {GRID_ROWS.map((y, rIdx) =>
            GRID_COLS.map((x, cIdx) => (
              <circle
                key={`dot-${rIdx}-${cIdx}`}
                cx={x}
                cy={y}
                r="1.15"
                fill="rgba(244, 243, 239, 0.14)"
              />
            ))
          )}

          {/* Concentric radar & drafting circles */}
          <circle
            cx={cx}
            cy={cy}
            r="156"
            fill="none"
            stroke="rgba(244, 243, 239, 0.32)"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r="122"
            fill="none"
            stroke="rgba(244, 243, 239, 0.24)"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r="84"
            fill="none"
            stroke="rgba(244, 243, 239, 0.2)"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r="42"
            fill="none"
            stroke="rgba(244, 243, 239, 0.18)"
            strokeWidth="1"
          />

          {/* Outer quadrant dimension arcs */}
          <path
            d={`M ${cx} ${cy - 186} A 186 186 0 0 1 ${cx + 186} ${cy}`}
            fill="none"
            stroke="rgba(244, 243, 239, 0.26)"
            strokeWidth="1"
          />
          <path
            d={`M ${cx} ${cy - 210} A 210 210 0 0 1 ${cx + 210} ${cy}`}
            fill="none"
            stroke="rgba(244, 243, 239, 0.2)"
            strokeWidth="1"
          />

          {/* Compass degree ticks around r=122..130 */}
          {COMPASS_TICKS.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const inner = deg % 30 === 0 ? 118 : 122;
            const outer = deg % 30 === 0 ? 131 : 127;
            const x1 = cx + Math.cos(rad) * inner;
            const y1 = cy + Math.sin(rad) * inner;
            const x2 = cx + Math.cos(rad) * outer;
            const y2 = cy + Math.sin(rad) * outer;
            return (
              <line
                key={`tick-${deg}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(244, 243, 239, 0.34)"
                strokeWidth="1"
              />
            );
          })}

          {/* Primary crosshair axes */}
          <line
            x1={cx - 195}
            y1={cy}
            x2={cx + 225}
            y2={cy}
            stroke="rgba(244, 243, 239, 0.28)"
            strokeWidth="1"
          />
          <line
            x1={cx}
            y1={cy - 224}
            x2={cx}
            y2={cy + 185}
            stroke="rgba(244, 243, 239, 0.28)"
            strokeWidth="1"
          />

          {/* Dashed diagonal drafting axes */}
          <line
            x1={cx - 154}
            y1={cy - 154}
            x2={cx + 154}
            y2={cy + 154}
            stroke="rgba(244, 243, 239, 0.16)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <line
            x1={cx + 154}
            y1={cy - 154}
            x2={cx - 154}
            y2={cy + 154}
            stroke="rgba(244, 243, 239, 0.16)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Top-right dimension bounding line */}
          <line
            x1={cx}
            y1={cy - 216}
            x2={cx + 210}
            y2={cy - 216}
            stroke="rgba(244, 243, 239, 0.28)"
            strokeWidth="1"
          />
          <line
            x1={cx + 210}
            y1={cy - 222}
            x2={cx + 210}
            y2={cy}
            stroke="rgba(244, 243, 239, 0.24)"
            strokeWidth="1"
          />

          {/* Left callout elbow */}
          <polyline
            points={`618,106 676,106 744,174 744,${cy}`}
            fill="none"
            stroke="rgba(244, 243, 239, 0.26)"
            strokeWidth="1"
          />
          <line
            x1="594"
            y1="106"
            x2="608"
            y2="106"
            stroke="rgba(244, 243, 239, 0.4)"
            strokeWidth="1"
          />
          <line
            x1="601"
            y1="99"
            x2="601"
            y2="113"
            stroke="rgba(244, 243, 239, 0.4)"
            strokeWidth="1"
          />

          {/* Bottom-right bounding bracket */}
          <line
            x1={cx + 156}
            y1={cy}
            x2={cx + 156}
            y2={cy + 156}
            stroke="rgba(244, 243, 239, 0.22)"
            strokeWidth="1"
          />
          <line
            x1={cx}
            y1={cy + 156}
            x2={cx + 162}
            y2={cy + 156}
            stroke="rgba(244, 243, 239, 0.22)"
            strokeWidth="1"
          />

          {/* Center target crosshair */}
          <line
            x1={cx - 8}
            y1={cy}
            x2={cx + 8}
            y2={cy}
            stroke="rgba(244, 243, 239, 0.6)"
            strokeWidth="1"
          />
          <line
            x1={cx}
            y1={cy - 8}
            x2={cx}
            y2={cy + 8}
            stroke="rgba(244, 243, 239, 0.6)"
            strokeWidth="1"
          />
        </svg>

        {/* Degree annotations around radar */}
        <div
          style={{
            position: "absolute",
            left: "908px",
            top: "145px",
            fontSize: "12px",
            color: "#8E8D87",
            fontFamily: "monospace",
          }}
        >
          0°
        </div>
        <div
          style={{
            position: "absolute",
            left: "1064px",
            top: "296px",
            fontSize: "12px",
            color: "#8E8D87",
            fontFamily: "monospace",
          }}
        >
          90°
        </div>
        <div
          style={{
            position: "absolute",
            left: "866px",
            top: "451px",
            fontSize: "12px",
            color: "#8E8D87",
            fontFamily: "monospace",
          }}
        >
          180°
        </div>
        <div
          style={{
            position: "absolute",
            left: "706px",
            top: "296px",
            fontSize: "12px",
            color: "#8E8D87",
            fontFamily: "monospace",
          }}
        >
          270°
        </div>

        {/* Outer frame micro coordinates */}
        <div
          style={{
            position: "absolute",
            left: "64px",
            bottom: "10px",
            fontSize: "11px",
            color: "#7E7D77",
            fontFamily: "monospace",
            letterSpacing: "0.08em",
          }}
        >
          0,0
        </div>
        <div
          style={{
            position: "absolute",
            right: "64px",
            bottom: "10px",
            fontSize: "11px",
            color: "#7E7D77",
            fontFamily: "monospace",
            letterSpacing: "0.08em",
          }}
        >
          1200x630
        </div>

        {/* Main foreground content inside frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "68px 74px 58px 74px",
            position: "relative",
          }}
        >
          {/* Top row: KA monogram + SYS_ENG // 2026 */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "flex-start",
                gap: "18px",
              }}
            >
              {/* Monogram box */}
              <div
                style={{
                  width: "76px",
                  height: "76px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(244, 243, 239, 0.36)",
                  backgroundColor: "#0E0E12",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "62px",
                    height: "62px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(244, 243, 239, 0.22)",
                    fontSize: "30px",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: "#F4F3EF",
                  }}
                >
                  KA
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  paddingTop: "4px",
                  gap: "6px",
                }}
              >
                <div
                  style={{
                    fontSize: "14px",
                    color: "#B5B4AD",
                    fontFamily: "monospace",
                    letterSpacing: "0.14em",
                  }}
                >
                  SYS_ENG // 2026
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#7E7D77",
                    fontFamily: "monospace",
                    letterSpacing: "0.16em",
                  }}
                >
                  MONOCHROME_V5
                </div>
              </div>
            </div>
          </div>

          {/* Center-left hero typography */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "12px",
              maxWidth: "700px",
            }}
          >
            <div
              style={{
                fontSize: "74px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.04,
                color: "#F4F3EF",
              }}
            >
              Kashif Ahmead
            </div>

            <div
              style={{
                marginTop: "16px",
                fontSize: "24px",
                fontWeight: 400,
                color: "#C4C3BC",
                letterSpacing: "0.01em",
              }}
            >
              Full-Stack & Systems Developer — Dehradun, IN
            </div>

            <div
              style={{
                marginTop: "30px",
                paddingBottom: "14px",
                borderBottom: "1px solid rgba(244, 243, 239, 0.24)",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "14px",
                fontSize: "16px",
                fontFamily: "monospace",
                letterSpacing: "0.11em",
                color: "#D8D7D0",
                width: "520px",
              }}
            >
              <span>NEXT.JS 16</span>
              <span style={{ color: "#7E7D77" }}>·</span>
              <span>TYPESCRIPT</span>
              <span style={{ color: "#7E7D77" }}>·</span>
              <span>C# .NET 10</span>
              <span style={{ color: "#7E7D77" }}>·</span>
              <span>MCP</span>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              gap: "20px",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "1px",
                backgroundColor: "rgba(244, 243, 239, 0.24)",
              }}
            />

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <div
                style={{
                  fontSize: "20px",
                  fontFamily: "monospace",
                  letterSpacing: "0.05em",
                  color: "#E8E7E2",
                }}
              >
                kashif.is-a.dev
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px 24px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(244, 243, 239, 0.65)",
                  backgroundColor: "#111115",
                  fontSize: "14px",
                  fontWeight: 700,
                  fontFamily: "monospace",
                  letterSpacing: "0.1em",
                  color: "#F4F3EF",
                }}
              >
                OPEN FOR 2026 INTERNSHIPS
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
