import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile, links } from "@/data/profile";

// wireframe.png 레이아웃: 둥근 프레임 안에 [원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 3개(세로)]
export default function Home() {
  return (
    <main className="flex min-h-dvh items-start justify-center px-4 py-8 sm:items-center sm:py-12">
      <section className="flex w-full max-w-md flex-col items-center gap-8 rounded-[2rem] border-2 border-gray-900 bg-white px-6 pb-10 pt-12 sm:px-8">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
      </section>
    </main>
  );
}
