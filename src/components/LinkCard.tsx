type Props = { title: string; url: string };

export default function LinkCard({ title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-xl border-2 border-neutral-300 bg-white px-5 py-4 dark:text-neutral-100 text-center font-medium transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-emerald-400"
    >
      {title}
    </a>
  );
}
