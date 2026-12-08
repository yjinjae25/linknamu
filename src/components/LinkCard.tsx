type Props = { title: string; url: string; count: number; onClick?: () => void };

export default function LinkCard({ title, url, count, onClick }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block w-full rounded-3xl border border-white/60 bg-white/40 px-14 py-[1.125rem] text-center text-[0.95rem] font-medium text-stone-800 shadow-[0_8px_24px_-12px_rgba(120,72,40,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_12px_28px_-12px_rgba(120,72,40,0.3)] dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] dark:hover:bg-white/10"
    >
      {title}
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-stone-500 dark:text-stone-400">
        {count}회
      </span>
    </a>
  );
}
