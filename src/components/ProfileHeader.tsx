import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {profile.image ? (
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={160}
          height={160}
          priority
          unoptimized={profile.image.endsWith(".svg")}
          className="h-36 w-36 rounded-full border-2 border-gray-900 object-cover sm:h-40 sm:w-40"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-gray-900 bg-emerald-100 text-4xl font-bold text-gray-900 sm:h-40 sm:w-40"
        >
          {profile.name.charAt(0)}
        </div>
      )}
      <h1 className="mt-5 text-xl font-bold text-gray-900">{profile.name}</h1>
      <p className="mt-2 text-base text-gray-700">{profile.bio}</p>
    </header>
  );
}
