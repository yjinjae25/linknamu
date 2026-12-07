type Props = { name: string; bio: string; avatar?: string };

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar}
          alt={`${name} 프로필 사진`}
          className="h-40 w-40 rounded-full border-2 border-neutral-300 object-cover dark:border-neutral-600"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-40 w-40 items-center justify-center rounded-full border-2 border-neutral-300 bg-emerald-100 text-6xl font-bold text-emerald-700 dark:border-neutral-600 dark:bg-emerald-900 dark:text-emerald-200"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-5 text-xl font-bold">{name}</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">{bio}</p>
    </header>
  );
}
