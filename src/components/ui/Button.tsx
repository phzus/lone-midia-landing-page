import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "inverse";
type Size = "md" | "lg";

// Botão retangular em caixa alta condensada, como os da V4 e as caixas das artes da Lone.
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md text-center font-display font-bold uppercase tracking-[0.06em] transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-[0.95rem]",
  lg: "px-7 py-4 text-lg",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_10px_24px_-12px_rgba(31,75,250,0.9)] hover:bg-brand-hi",
  outline:
    "border border-white/35 text-white hover:border-white hover:bg-white/5",
  inverse:
    "bg-white text-brand shadow-[0_10px_24px_-12px_rgba(0,0,0,0.5)] hover:bg-[#eef2ff]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type AsLink = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children">;

type AsButton = CommonProps & {
  href?: undefined;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, sizes[size], variants[variant], className);

  if (props.href !== undefined) {
    const { href, external, variant: _v, size: _s, className: _c, children: _ch, ...rest } =
      props as AsLink;
    const extraProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <a href={href} className={classes} {...extraProps} {...rest}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } =
    props as AsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
