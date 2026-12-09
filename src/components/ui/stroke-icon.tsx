export const mailIcon = [
  'M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10',
  'M3 7l9 6l9 -6',
];

export const pauseIcon = [
  'M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z',
  'M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z',
];

export const playIcon = ['M7 4v16l13 -8z'];

type StrokeIconProps = {
  strokes: string[];
  className?: string;
};

export const StrokeIcon = ({
  strokes,
  className = 'size-[1.125em] shrink-0',
}: StrokeIconProps) => {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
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
