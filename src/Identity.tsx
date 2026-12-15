const letters = {
  S: 'M77 31H52C51 23 46 20 38 20C31 20 27 23 27 27C27 32 31 34 48 38C69 43 79 51 79 69C79 90 62 102 39 102C16 102 0 90 0 68H26C27 77 32 81 41 81C49 81 53 78 53 73C53 68 48 66 32 62C13 57 1 50 1 31C1 12 17 0 39 0C62 0 76 11 77 31Z',
  I: 'M0 2H26V100H0Z',
  G: 'M87 35H60Q57 22 45 22C32 22 26 33 26 51C26 70 33 80 46 80C56 80 62 75 63 67H44V48H88V100H70L68 90Q60 102 41 102C16 102 0 82 0 51C0 21 18 0 45 0Q82 0 87 35Z',
  N: 'M0 100V2H26L58 56V2H83V100H57L25 46V100Z',
  A: 'M0 100L32 2H63L95 100H67L63 84H31L26.5 100ZM37 63H57L47 27Z',
  L: 'M0 2H26V78H66V100H0Z',
  O: 'M46 0C74 0 92 20 92 51C92 82 74 102 46 102S0 82 0 51S18 0 46 0ZM46 22C33 22 27 33 27 51S33 80 46 80S65 69 65 51S59 22 46 22Z',
  E: 'M0 2H72V24H26V39H68V60H26V78H73V100H0Z',
}

// Optical spacing is fixed in artwork units, independent of installed fonts.
export function Wordmark() {
  return (
    <svg viewBox="0 0 902 102" fill="currentColor" fillRule="evenodd" aria-hidden="true"
      preserveAspectRatio="none" className="wordmark">
      <path d={letters.S} />
      <path transform="translate(83)" d={letters.I} />
      <path transform="translate(113)" d={letters.G} />
      <path transform="translate(207)" d={letters.N} />
      <path transform="translate(292)" d={letters.A} />
      <path transform="translate(389)" d={letters.L} />
      <path d="M465 102L506 0H533L492 102Z" fill="var(--blue)" />
      <path transform="translate(542)" d={letters.N} />
      <path transform="translate(629)" d={letters.O} />
      <path transform="translate(725)" d={letters.I} />
      <path transform="translate(755)" d={letters.S} />
      <path transform="translate(838) scale(.8767 1)" d={letters.E} />
    </svg>
  )
}

export function Wave() {
  return (
    <svg className="wave" width="48" height="28" viewBox="0 0 48 28" aria-hidden="true">
      {[4, 10, 19, 12, 24, 14, 28, 10, 18, 8, 4].map((height, i) =>
        <rect key={i} x={i * 4.5} y={(28 - height) / 2} width="3" height={height} fill="currentColor" />
      )}
    </svg>
  )
}

const icons = {
  arrow: <path d="M3 12H21M13 4l8 8-8 8" />,
  grid: <path fill="currentColor" stroke="none" d="M2 2h8.5v8.5H2zm11.5 0H22v8.5h-8.5zM2 13.5h8.5V22H2zm11.5 0H22V22h-8.5z" />,
  list: <path strokeWidth="2" d="M2 5h20M2 12h20M2 19h20" />,
  theme: <><circle cx="12" cy="12" r="9.5"/><path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0 0 19Z"/></>,
  close: <path d="M4 4l16 16m0-16L4 20"/>,
  expand: <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>,
  link: <path d="M10 5l2-2a6.36 6.36 0 0 1 9 9l-3 3a6.36 6.36 0 0 1-9 0M14 19l-2 2a6.36 6.36 0 0 1-9-9l3-3a6.36 6.36 0 0 1 9 0"/>,
  check: <path d="m3 13 6 6L21 5"/>,
}

export function Icon({ name, size = 20, className = '' }: {
  name: keyof typeof icons, size?: number, className?: string
}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" className={className}>
      {icons[name]}
    </svg>
  )
}
