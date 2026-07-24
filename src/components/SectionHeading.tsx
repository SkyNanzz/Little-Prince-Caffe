export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} mb-10 sm:mb-14`}>
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight ${
          light ? "text-amber-50" : "text-stone-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? "text-amber-50/70" : "text-stone-600"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-6 flex items-center justify-center gap-2">
        <span className={`block h-0.5 w-8 rounded-full ${light ? "bg-amber-500" : "bg-amber-700"}`} />
        <span className={`block h-0.5 w-3 rounded-full ${light ? "bg-amber-500/60" : "bg-amber-700/60"}`} />
      </div>
    </div>
  );
}
