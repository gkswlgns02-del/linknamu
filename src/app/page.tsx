import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile, links } from "@/data/profile";

// 레이아웃: [원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 3개(세로)]
export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh justify-center overflow-hidden px-7 py-16 sm:items-center sm:px-10 sm:py-20">
      {/* 배경 장식: 글래스 카드 뒤로 은은하게 비치는 따뜻한 빛 번짐 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-100/60 blur-3xl" />
      </div>

      <section className="flex w-full max-w-sm flex-col items-center gap-11 sm:gap-12">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
      </section>
    </main>
  );
}
