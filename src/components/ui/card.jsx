export function Card({ children, className = "" }) {
  return <div className={`p-4 rounded-xl bg-neutral-900 ${className}`}>{children}</div>;
}

export function CardHeader({ children }) {
  return <div className="mb-2">{children}</div>;
}

export function CardTitle({ children }) {
  return <h4 className="text-lg font-semibold">{children}</h4>;
}

export function CardContent({ children }) {
  return <div className="mb-4">{children}</div>;
}

export function CardFooter({ children }) {
  return <div className="mt-4">{children}</div>;
}
