export default function ProfileImage({ src, alt, className = "profile.pic.jpeg", size = "large" }) {
  const sizeClasses = {
    small: "w-20 h-20",
    medium: "w-32 h-32",
    large: "w-40 h-40",
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full rounded-full object-cover border-2 border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 rounded-full border-2 border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
}
