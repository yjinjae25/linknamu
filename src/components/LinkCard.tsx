type Props = { title: string; url: string };

export default function LinkCard({ title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-3xl border border-white/60 bg-white/40 px-6 py-[1.125rem] text-center text-[0.95rem] font-medium text-stone-800 shadow-[0_8px_24px_-12px_rgba(120,72,40,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_12px_28px_-12px_rgba(120,72,40,0.3)] dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] dark:hover:bg-white/10"
    >
      {title}
    </a>
  );
}
