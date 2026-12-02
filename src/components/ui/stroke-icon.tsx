export const mailIcon = [
  'M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10',
  'M3 7l9 6l9 -6',
];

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
