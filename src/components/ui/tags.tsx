export const Tags = ({ tags }: { tags: readonly string[] }) => {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => {
        return (
          <li
            key={tag}
            className="rounded-full border border-fg/15 px-3 py-0.5 text-sm text-fg/80"
          >
            {tag}
          </li>
        );
      })}
    </ul>
  );
};
