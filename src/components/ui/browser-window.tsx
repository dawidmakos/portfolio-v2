type BrowserWindowProps = {
  url?: React.ReactNode;
  title?: string;
  className?: string;
  bare?: boolean;
  children: React.ReactNode;
};

export const BrowserWindow = ({
  url,
  title,
  className = '',
  bare = false,
  children,
}: BrowserWindowProps) => {
  const label = url ? (
    <span className="max-w-[60vw] min-w-0 overflow-x-clip rounded-lg bg-fg/6 px-3.5 py-1 text-[13px] text-ellipsis whitespace-nowrap text-muted">
      {url}
    </span>
  ) : (
    <span className="text-sm font-medium text-muted">{title}</span>
  );
  const bar = !bare && (
    <div className="grid h-11 grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-fg/8 px-4">
      <span aria-hidden className="flex gap-2">
        <i className="size-2.75 rounded-full bg-fg/15" />
        <i className="size-2.75 rounded-full bg-fg/15" />
        <i className="size-2.75 rounded-full bg-fg/15" />
      </span>
      {label}
    </div>
  );

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-fg/10 bg-window shadow-[0_30px_60px_-30px_rgb(2_6_23/0.35)] dark:shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] ${className}`}
    >
      {bar}
      {children}
    </div>
  );
};
