export default function HeroBanner({ title, subtitle, cta, onCtaClick }) {
  return (
    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-indigo-100 mb-8">
            {subtitle}
          </p>
        )}
        {cta && (
          <button
            onClick={onCtaClick}
            className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition"
          >
            {cta}
          </button>
        )}
      </div>
    </div>
  )
}
