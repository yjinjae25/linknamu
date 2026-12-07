import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="relative flex min-h-[640px] w-full max-w-sm flex-col rounded-[2rem] border-2 border-neutral-300 bg-white px-8 pb-8 pt-14 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
        <ThemeToggle />

        {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
        <ProfileHeader {...profile} />

        {/* 하단: 링크 카드 3개 (세로 배치) */}
        <section className="mt-10 flex flex-col gap-6">
          {links.map((link) => (
            <LinkCard key={link.id} title={link.title} url={link.url} />
          ))}
        </section>

        <footer className="mt-auto pt-12 text-center tracking-widest text-neutral-400 dark:text-neutral-600">
          ....
        </footer>
      </div>
    </main>
  );
}
