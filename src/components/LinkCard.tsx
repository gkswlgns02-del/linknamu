import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-20 w-full flex-col items-center justify-center rounded-2xl border-2 border-gray-900 bg-white px-5 py-4 text-center transition hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-[0_4px_0_0_#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:translate-y-0 active:shadow-none"
    >
      <span className="font-semibold text-gray-900">{link.title}</span>
      {link.description && <span className="mt-0.5 text-sm text-gray-500">{link.description}</span>}
    </a>
  );
}
