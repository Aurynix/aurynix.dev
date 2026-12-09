// List with square 8px red bullets (instead of check marks).
export function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-col gap-3 text-copy text-body ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span aria-hidden className="mt-[0.6em] size-2 flex-none bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}
