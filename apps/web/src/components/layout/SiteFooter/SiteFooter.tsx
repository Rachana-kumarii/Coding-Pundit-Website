import { siteConfig } from '@/config/site.config';

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#06663A] bg-[#087443] px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 text-sm text-white">
        <p className="font-semibold text-white">{siteConfig.name}</p>

        <p className="text-[#EAF5EE]">{siteConfig.institute}</p>

        <p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="font-medium text-[#F2B632] transition hover:text-white hover:underline"
          >
            {siteConfig.contactEmail}
          </a>
        </p>

        <p className="mt-4 text-xs text-[#EAF5EE]">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
