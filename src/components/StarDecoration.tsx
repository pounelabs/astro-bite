type StarProps = {
  className?: string;
  size?: number;
};

export default function StarDecoration({ className = "", size = 24 }: StarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 0L14.59 8.41L23 12L14.59 15.59L12 24L9.41 15.59L1 12L9.41 8.41L12 0Z"
        fill="currentColor"
        stroke="#000"
        strokeWidth="1.5"
      />
    </svg>
  );
}
