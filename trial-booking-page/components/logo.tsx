export function Logo({
  size = "default",
  showTagline = true,
}: { size?: "small" | "default" | "large"; showTagline?: boolean }) {
  const sizeMap = {
    small: { width: "120px", height: "30px" },
    default: { width: "180px", height: "45px" },
    large: { width: "240px", height: "60px" },
  }

  const s = sizeMap[size]

  return (
    <div className="flex items-center gap-3">
      <div
        style={{
          position: "relative",
          width: s.width,
          height: s.height,
          overflow: "hidden",
          borderRadius: "4px",
        }}
      >
        <iframe
          loading="lazy"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
            border: "none",
            padding: 0,
            margin: 0,
            pointerEvents: "none",
          }}
          src="https://www.canva.com/design/DAGuSZmIklc/DZCZymosvLNltJgzyabASA/view?embed"
          allowFullScreen
          allow="fullscreen"
        />
      </div>
          </div>
  )
}
