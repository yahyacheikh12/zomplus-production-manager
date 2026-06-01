import { Link as RouterLink } from 'react-router-dom'

export default function Link({ to, className, children, ...props }) {
  return (
    <RouterLink
      to={to}
      className={className}
      {...props}
    >
      {children}
    </RouterLink>
  )
}
