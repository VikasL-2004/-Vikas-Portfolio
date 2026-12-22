const themes = {
  ledger: ['#dcecff', '#22558d', 'TextUtil'],
  haven: ['#f9e6d5', '#864320', 'Portfolio'],
  skillpath: ['#ede3ff', '#6540a1', 'Code Hub'],
  //trail: ['#dcf0e6', '#2b624d', 'Trail Atlas'],
  sprint: ['#f8e0ec', '#983a60', 'Habit'],
}

function TemplateLayout({ id, tint, ink }) {
  if (id === 'ledger') return <>
    <rect x="45" y="68" width="270" height="39" rx="6" fill={ink} />
    <text x="57" y="82" fill="#fff" fontSize="8">Editing Text</text>
    <text x="57" y="98" fill="#fff" fontSize="15" fontWeight="700">Hi, hi, hI ...</text>
    <rect x="45" y="115" width="153" height="57" rx="6" fill={tint} />
    {[17, 24, 14, 31, 26, 34, 21].map((height, index) => <rect key={index} x={56 + index * 18} y={163 - height} width="10" height={height} rx="2" fill={ink} />)}
    <rect x="207" y="115" width="108" height="57" rx="6" fill={tint} />
    <text x="218" y="132" fill={ink} fontSize="9" fontWeight="700">Editing all text</text>
    <path d="M218 143h77m-77 9h65m-65 9h72" stroke={ink} strokeWidth="2" strokeLinecap="round" />
  </>/*
  if (id === 'haven') return <>
    <rect x="45" y="67" width="270" height="50" rx="7" fill={tint} />
    <text x="56" y="97" fill={ink} fontFamily="Georgia, serif" fontSize="19" fontWeight="700">Objects for home.</text>
    {[['M220 104h24l-4-19h-16Z', 'Vase'], ['M228 103h22m-19 0v-19h15v19', 'Candle'], ['M225 102q12-22 25 0Z', 'Ceramic bowl']].map(([path, label], index) => (
      <g key={label} transform={`translate(${index * 92} 0)`}>
        <rect x="45" y="124" width="86" height="46" rx="5" fill={tint} />
        <path d={path} transform="translate(-150 50)" stroke={ink} strokeWidth="2" fill="none" strokeLinejoin="round" />
        <text x="52" y="164" fill={ink} fontSize="8">{label}</text>
      </g>
    ))}
  </>*/
  if (id === 'skillpath') return <>
    <rect x="45" y="68" width="115" height="103" rx="6" fill={ink} />
    <text x="56" y="113" fill="#fff" fontSize="12" fontWeight="700">Keep learning</text>
    <rect x="56" y="127" width="91" height="5" rx="2.5" fill="#ffffff70" />
    <rect x="56" y="127" width="59" height="5" rx="2.5" fill="#fff" />
    <text x="56" y="149" fill="#fff" fontSize="9">Course progress</text>
    {['Foundations', 'Responsive layouts', 'Change programming lang.'].map((label, index) => (
      <g key={label} transform={`translate(0 ${index * 35})`}>
        <rect x="168" y="68" width="147" height="31" rx="5" fill={tint} />
        <circle cx="181" cy="83.5" r="5" fill={ink} />
        <text x="192" y="87" fill={ink} fontSize="9" fontWeight="700">{label}</text>
      </g>
    ))}
  </>
  /*if (id === 'trail') return <>
    <rect x="45" y="68" width="164" height="104" rx="6" fill={tint} />
    <path d="M45 142q52-58 164-53M45 154q65-57 164-54M61 172q50-54 148-61" stroke="#80a798" fill="none" />
    <path d="M63 147l29-19 14 6 26-27 28 2 27-23" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="63" cy="147" r="4" fill={ink} /><circle cx="187" cy="86" r="4" fill={ink} />
    <text x="220" y="91" fill={ink} fontFamily="Georgia, serif" fontSize="15" fontWeight="700">Ridge Loop</text>
    <text x="220" y="113" fill={ink} fontSize="10">8.2 km · 3 hours</text>
    <rect x="220" y="123" width="58" height="16" rx="8" fill={tint} />
    <text x="228" y="134" fill={ink} fontSize="8" fontWeight="700">MODERATE</text>
  </>*/
  return ['Work', 'Resume', 'Contact '].map((label, index) => (
    <g key={label} transform={`translate(${index * 92} 0)`}>
      <rect x="45" y="68" width="86" height="104" rx="6" fill={tint} />
      <text x="52" y="83" fill={ink} fontSize="9" fontWeight="700">{label}</text>
      {Array.from({ length: index === 1 ? 3 : 2 }, (_, row) => <g key={row} transform={`translate(0 ${row * 23})`}>
        <rect x="51" y="92" width="74" height="18" rx="3" fill="#fff" />
        <path d="M57 99h51m-51 5h28" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      </g>)}
    </g>
  ))
}

export default function TemplateArtwork({ id }) {
  const [tint, ink, title] = themes[id] ?? themes.sprint

  return (
    <svg aria-hidden="true" viewBox="0 0 360 198" className="block aspect-[360/198] w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.045]">
      <rect width="360" height="198" fill={tint} />
      <circle cx="306" cy="15" r="83" fill={ink} opacity=".10" />
      <rect x="32" y="28" width="296" height="156" rx="10" fill="white" stroke={ink} strokeOpacity=".35" />
      <path d="M33 58h294" stroke={ink} strokeOpacity=".25" />
      <circle cx="46" cy="43" r="3.5" fill={ink} />
      <text x="55" y="47" fill={ink} fontSize="11" fontWeight="700">{title}</text>
      <g className="motion-safe:group-open/preview:animate-rise motion-safe:[animation-delay:90ms]">
        <TemplateLayout id={id} tint={tint} ink={ink} />
      </g>
    </svg>
  )
}
