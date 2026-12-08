import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="relative flex w-full max-w-sm flex-col px-2 pb-6 pt-16">
        <ThemeToggle />

        {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
        <ProfileHeader {...profile} />

        {/* 하단: 링크 카드 3개 (세로 배치) */}
        <section className="mt-12 flex flex-col gap-4">
          {links.map((link) => (
            <LinkCard key={link.id} title={link.title} url={link.url} />
          ))}
        </section>

        <footer className="mt-16 text-center tracking-widest text-stone-400 dark:text-stone-600">
          ....
        </footer>
      </div>
    </main>
  );
}
