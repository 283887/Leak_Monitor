interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'outline';
  isLoading?: boolean;
}

export const Button = ({ variant = 'primary', isLoading, children, ...props }: ButtonProps) => {
  const base = "px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center disabled:opacity-50";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    outline: "border border-slate-700 hover:bg-slate-800 text-slate-300"
  };

  return (
    <button className={`${base} ${variants[variant]}`} disabled={isLoading} {...props}>
      {isLoading ? "Ładowanie..." : children}
    </button>
  );
};
