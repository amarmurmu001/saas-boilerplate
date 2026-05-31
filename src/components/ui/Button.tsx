---
export interface Props {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const { variant = "default", size = "md" } = Astro.props;

const variants = {
  default: "bg-blue-600 text-white hover:bg-blue-700",
  outline: "border border-gray-700 text-gray-300 hover:bg-gray-800",
  ghost: "text-gray-300 hover:bg-gray-800",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};
---

<button class={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${variants[variant]} ${sizes[size]}`}>
  <slot />
</button>
