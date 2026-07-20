export const BackgroundGradient = ({ hideOverlay }: { hideOverlay?: boolean }) => {
  return (
    <div
      style={{
        backgroundImage: `radial-gradient(at top left, #F66135 30%, transparent 80%), radial-gradient(at bottom, #FBB39E 0%, transparent 60%), radial-gradient(at top right, #FFAC00, transparent), radial-gradient(at bottom right, #F66135 0%, transparent 50%)`,
        backgroundBlendMode: 'saturation',
      }}
      className="absolute top-0 left-0 opacity-30 h-screen w-full overflow-hidden pointer-events-none"
    >
      {!hideOverlay && (
        <div
          style={{
            backgroundImage: 'linear-gradient(0deg, #FFFFFF 60%, rgba(0, 0, 0, 0) 100%)',
          }}
          className="absolute inset-0 z-10"
        />
      )}
    </div>
  )
}
