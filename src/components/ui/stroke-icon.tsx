type StrokeIconProps = {
  strokes: string[];
};

export const StrokeIcon = ({ strokes }: StrokeIconProps) => {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-[1.125em] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokes.map((d) => {
        return <path key={d} d={d} />;
      })}
    </svg>
  );
};
