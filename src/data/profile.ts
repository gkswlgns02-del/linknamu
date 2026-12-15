// ⚠️ 보여 주기용 더미 데이터입니다. 실제 내용은 나중에 채워 주세요.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image?: string; // public/ 기준 경로 또는 외부 URL(next.config.ts의 remotePatterns 등록 필요). 없으면 이름 첫 글자로 표시
};

export const profile: Profile = {
  name: "한지훈",
  bio: "AI 개발에 관심이 많아요",
  image: "https://placehold.co/150x150/orange/white/png",
};

export const links: LinkItem[] = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/gkswlgns02-del" },
  { id: "blog", title: "✍️ 블로그", url: "https://example.com" }, // TODO: 실제 블로그 주소로 교체
  { id: "email", title: "📫 이메일", url: "mailto:you@example.com" }, // TODO: 실제 이메일로 교체
];
