import * as FaIcons from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";
import { MdMessage } from "react-icons/md";

export default function SocialFixedBtn({
  socials,
}: {
  socials?: { icon: string; url: string }[];
}) {
  const [open, setOpen] = useState(false);

  if (!socials?.length) return null;

  // Always use Messenger icon as the main FAB button
  const MainIcon = MdMessage;
  const FabIcon = open ? FaIcons.FaTimes : FaIcons.FaPlus;

  return (
    <div className="fixed bottom-4 right-5 z-50 flex flex-col items-end">
      <div
        className={`mb-2 flex flex-col items-end gap-3 transition-all duration-300 ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
        style={{ zIndex: 51 }}
      >
        {open &&
          socials?.map((social, i: number) => {
            const Icon = FaIcons[social.icon as keyof typeof FaIcons];
            if (!Icon) return null;
            return (
              <Link
                key={i}
                to={social.url}
                target="_blank"
                className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-blue-100 bg-white text-primary shadow-lg transition-all duration-200 hover:bg-blue-50"
                rel="noopener noreferrer"
                style={{
                  transform: `scale(${open ? 1 : 0.5})`,
                  opacity: open ? 1 : 0,
                  transitionDelay: `${i * 40}ms`,
                }}
              >
                <Icon className="text-2xl" />
              </Link>
            );
          })}
      </div>
      {/* Main FAB button */}
      <button
        aria-label={open ? "Close social menu" : "Open social menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="relative z-50 flex h-12 sm:h-14 w-12 sm:w-14 items-center justify-center rounded-full bg-gradient-to-tr from-accent/60 to-accent text-white shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95"
        type="button"
        style={{ boxShadow: "0 8px 24px 0 rgba(0,0,0,0.18)" }}
      >
        <span
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            open ? "opacity-0" : "opacity-100"
          }`}
        >
          <MainIcon className="text-2xl" />
        </span>
        <span
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <FabIcon className="text-2xl" />
        </span>
      </button>
    </div>
  );
}
