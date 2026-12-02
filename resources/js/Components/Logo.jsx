
// Isotipo + logotipo de Club Plaza
function Logo({ light = false, onClick }) {
  return (
    <a
      href="/eventos#inicio"
      onClick={onClick}
      className="group flex items-center gap-2.5"
      aria-label="Club Atlético Plaza Huincul, ir al inicio"
    >
      {/* Escudo del club */}
      <img
        src="/images/LogoCAPH.jpeg"
        alt="Escudo Club Atlético Plaza Huincul"
        className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
      />

      {/* Nombre del club */}
      <span
        className={`font-display text-2xl font-extrabold tracking-tight transition-colors ${
          light
            ? 'text-white group-hover:text-blue-100'
            : 'text-blue-950 group-hover:text-blue-700 dark:text-blue-100 dark:group-hover:text-blue-300'
        }`}
      >
        Club Atlético Plaza Huincul
      </span>
    </a>
  )
}

export default Logo
