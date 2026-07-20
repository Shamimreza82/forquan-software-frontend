export const Em: React.FC<React.HTMLAttributes<HTMLElement>> = ({ children, ...props }) => {
  return (
    <em className="not-italic text-black" {...props}>
      {children}
    </em>
  )
}

export const Br: React.FC<React.HTMLAttributes<HTMLSpanElement>> = (props) => {
  return (
    <span {...props}>
      <br />
    </span>
  )
}
