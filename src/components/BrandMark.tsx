interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 24 }: BrandMarkProps) {
  const width = Math.round(size * (152 / 170));

  return (
    <img
      src="/images/rn-logo.png"
      alt=""
      width={width}
      height={size}
      className="block shrink-0 object-contain"
      aria-hidden="true"
    />
  );
}
