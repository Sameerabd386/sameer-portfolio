export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
