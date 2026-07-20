export const Logo: React.FC<React.SVGAttributes<SVGSVGElement>> = (props) => {
  const textColor = '#111111'
  const accent = '#F66135'

  return (
    <svg viewBox="0 0 420 120" {...props}>
      <path
        d="M60 10 L100 25 V60 C100 85 80 100 60 110 C40 100 20 85 20 60 V25 Z"
        fill={accent}
      />

      <text
        x="43"
        y="75"
        fontSize="48"
        fontWeight="700"
        fill="#ffffff"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        F
      </text>

      <text
        x="130"
        y="65"
        fill={textColor}
        fontSize="34"
        fontWeight="700"
        fontFamily="Inter, Arial, sans-serif"
        letterSpacing="1"
      >
        FORQUAN
      </text>

      <text
        x="130"
        y="95"
        fill={accent}
        fontSize="20"
        fontWeight="600"
        fontFamily="Inter, Arial, sans-serif"
        letterSpacing="4"
      >
        SOFTWARE
      </text>
    </svg>
  )
}
