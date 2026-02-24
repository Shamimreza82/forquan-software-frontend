import { HTMLChakraProps, chakra, useColorModeValue } from '@chakra-ui/react'

export const Logo: React.FC<HTMLChakraProps<'svg'>> = (props) => {
  const textColor = useColorModeValue('#1a202c', '#ffffff')
  const accent = '#6C4CF1'

  return (
    <chakra.svg viewBox="0 0 420 120" {...props}>
      {/* Shield Icon (Trust & Security) */}
      <path
        d="M60 10 L100 25 V60 C100 85 80 100 60 110 C40 100 20 85 20 60 V25 Z"
        fill={accent}
      />

      {/* F Monogram */}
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

      {/* Brand Name */}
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

      {/* Tagline */}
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
    </chakra.svg>
  )
}
