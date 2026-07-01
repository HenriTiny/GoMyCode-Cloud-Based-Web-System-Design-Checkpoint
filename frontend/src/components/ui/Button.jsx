const Button = ({
  children,
  type = "button",
  onClick,
  disabled = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full rounded-lg bg-green-600 px-4 py-2
        font-medium text-white
        transition hover:bg-green-700
        disabled:cursor-not-allowed disabled:bg-green-400
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;