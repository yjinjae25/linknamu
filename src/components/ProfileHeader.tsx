type Props = { name: string; bio: string; avatar?: string };

const ring =
  "h-32 w-32 rounded-full border-4 border-white/80 shadow-[0_12px_32px_-8px_rgba(120,72,40,0.4)] ring-1 ring-black/5 dark:border-white/15 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)] dark:ring-white/10";

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar}
          alt={`${name} 프로필 사진`}
          className={`${ring} object-cover`}
        />
      ) : (
        <div
          aria-hidden
          className={`${ring} flex items-center justify-center bg-orange-100 text-5xl font-bold text-orange-700 dark:bg-orange-900 dark:text-orange-200`}
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-[18rem] text-[0.9rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
