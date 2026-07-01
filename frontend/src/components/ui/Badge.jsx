import React from "react";

export default function Badge({
  children,
  status,
  variant,
  size = "md",
  pill = true,
  className = "",
}) {
  // Mapping métier (backend → frontend)
  const statusConfig = {
    // Donations
    Available: { label: "Disponible", variant: "success" },
    Reserved: { label: "Réservé", variant: "warning" },
    Completed: { label: "Terminé", variant: "info" },
    Cancelled: { label: "Annulé", variant: "danger" },

    // Reservations
    Active: { label: "Active", variant: "primary" },
  };

  // Base styles
  const baseStyles =
    "inline-flex items-center justify-center font-semibold leading-none whitespace-nowrap";

  // Size variations
  const sizeStyles = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
    lg: "text-base px-3 py-1.5",
  };

  // Color variants
  const variantStyles = {
    primary: "bg-blue-600 text-white",
    success: "bg-green-600 text-white",
    warning: "bg-yellow-400 text-black",
    danger: "bg-red-600 text-white",
    info: "bg-cyan-600 text-white",
    gray: "bg-gray-600 text-white",
  };

  // Determine config
  const config = status ? statusConfig[status] : null;

  const finalVariant = variant || config?.variant || "gray";
  const label = children || config?.label || status || "Unknown";

  const shapeClass = pill ? "rounded-full" : "rounded-md";

  return (
    <span
      className={`
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[finalVariant]}
        ${shapeClass}
        ${className}
      `}
    >
      {label}
    </span>
  );
}