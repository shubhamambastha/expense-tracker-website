// Real app screenshots from the app repo's assets/branding/play_screenshots,
// resized to 640px webp. Re-export them when the Play Store listing changes.
export default function PhoneMockup({ src, alt, className = "", loading = "lazy" }) {
  return (
    <div
      className={`w-[280px] rounded-[40px] border-4 border-surface-2 bg-black p-2 shadow-2xl shadow-black ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={640}
        height={1138}
        loading={loading}
        className="aspect-[9/16] w-full rounded-[32px]"
      />
    </div>
  )
}
