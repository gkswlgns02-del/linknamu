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
  image?: string; // public/ 기준 경로. 없으면 이름 첫 글자로 표시
};

export const profile: Profile = {
  name: "JH",
  bio: "세계 최강 바이브 코더",
  image: "/profile-placeholder.svg", // TODO: 실제 프로필 사진으로 교체
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com", description: "코드 저장소" }, // TODO
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com", description: "경력 & 이력" }, // TODO
  { id: "blog", title: "Blog", url: "https://example.com", description: "개발 기록" }, // TODO
];
