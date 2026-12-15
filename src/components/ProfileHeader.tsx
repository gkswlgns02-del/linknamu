import Image from "next/image";
import type { Profile } from "@/data/profile";

// 사진: 흰 테두리 링 + 부드러운 그림자로 살짝 떠 보이는 입체감
const avatarClass =
  "h-28 w-28 rounded-full object-cover ring-4 ring-white/80 shadow-[0_12px_30px_-8px_rgba(180,100,60,0.45),0_2px_6px_rgba(0,0,0,0.06)] sm:h-32 sm:w-32";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {profile.image ? (
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={150}
          height={150}
          priority
          unoptimized={profile.image.endsWith(".svg")}
          className={avatarClass}
        />
      ) : (
        <div
          aria-hidden
          className={`${avatarClass} flex items-center justify-center bg-orange-100 text-4xl font-bold text-orange-900/80`}
        >
          {profile.name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900">{profile.name}</h1>
      <p className="mt-1.5 text-[15px] text-stone-600">{profile.bio}</p>
    </header>
  );
}
