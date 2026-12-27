interface BrandMarkProps {
  readonly className?: string;
}

const BrandMark = ({ className }: BrandMarkProps) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <rect x="2" y="2" width="11" height="11" stroke="currentColor" strokeWidth="1.5" />
    <rect x="7" y="7" width="11" height="11" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export { BrandMark };
