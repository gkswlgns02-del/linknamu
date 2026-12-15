import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // mailto: 같은 링크는 새 탭 대신 메일 앱으로 바로 열리도록 웹 주소만 새 탭으로 연다
  const isWeb = link.url.startsWith("http");
  return (
    <a
      href={link.url}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noopener noreferrer" : undefined}
      className="flex min-h-[60px] w-full flex-col items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-6 py-[18px] text-center shadow-[0_4px_20px_-6px_rgba(160,90,50,0.18)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_8px_26px_-8px_rgba(160,90,50,0.26)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="text-[15px] font-semibold text-stone-800">{link.title}</span>
      {link.description && <span className="mt-0.5 text-sm text-stone-500">{link.description}</span>}
    </a>
  );
}
