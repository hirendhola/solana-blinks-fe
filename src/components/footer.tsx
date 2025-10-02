import { CONFIG } from "@/config";
import { ModeToggle } from "./mode-toggle";

export const Footer = () => (
  <footer className="w-full border-t bg-background text-sm text-muted-foreground">
    <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row">
      {/* Left Section: Branding and Credit */}
      <div className="text-center sm:text-left">
        <p className="font-semibold text-foreground">
          Solana Blinks Payment System
        </p>
        <div className="mt-2 flex items-center justify-center gap-1.5 sm:justify-start">
          Built with
          <a
            href="https://hirenx.in"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center text-primary"
            aria-label="Hiren's website"
          >
            <i className="ri-heart-line h-5 w-5"></i>{" "}
          </a>
          by
          <a
            href="https://hirenx.in"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 font-medium text-foreground transition-colors hover:text-primary"
          >
            Hiren Dhola
          </a>
        </div>
      </div>

      {/* Right Section: Network Status, Links, and Theme Toggle */}
      <div className="flex items-center gap-6">
        <div className="hidden items-center gap-2 md:flex">
          <span className="text-muted-foreground">Network:</span>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">
            {CONFIG.SOLANA_NETWORK}
          </span>
        </div>
        <div className="h-6 w-px bg-border" />
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-foreground"
          >
            <i className="ri-github-fill"></i>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="transition-colors hover:text-foreground"
          >
            <i className="ri-twitter-x-line"></i>{" "}
          </a>
        </div>
        <ModeToggle />
      </div>
    </div>
  </footer>
);
