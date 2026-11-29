"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { SITE_NAME } from "@/lib/constants";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { InstallButton } from "@/components/install-button";
import Link from "next/link";

interface NavbarProps {
  simple?: boolean;
}

export function Navbar({ simple = false }: NavbarProps = {}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (pathname === "/") {
      e.preventDefault();
      
      // Dispatch an event to tell HeroSection to unlock the mobile scroll lock
      window.dispatchEvent(new Event("unlock-scroll"));
      setMobileOpen(false);

      setTimeout(() => {
        const elem = document.getElementById(targetId);
        if (elem) {
          // Perfectly center the section in the viewport
          elem.scrollIntoView({ behavior: "smooth", block: "center" });
          
          // Update URL hash without causing a jump
          window.history.pushState(null, "", `/#${targetId}`);
        }
      }, 50); // Wait for React to unlock the body
    }
  };

  const renderNavLink = (targetId: string, label: string, className: string) => {
    if (pathname === "/") {
      return (
        <a 
          href={`#${targetId}`}
          onClick={(e) => handleScroll(e, targetId)}
          className={className}
        >
          {label}
        </a>
      );
    }
    return (
      <Link href={`/#${targetId}`} className={className}>
        {label}
      </Link>
    );
  };

  return (
    <div className="absolute top-4 sm:top-6 left-0 right-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto transition-all duration-300 rounded-full border flex items-center justify-between w-full max-w-4xl
          ${scrolled
            ? "bg-background/80 backdrop-blur-xl border-black/50 shadow-[0_0_15px_rgba(0,0,0,0.4)] dark:border-white/50 dark:shadow-[0_0_15px_rgba(255,255,255,0.4)] py-2 px-2.5 sm:px-3"
            : "bg-background/40 backdrop-blur-md border-black/30 shadow-[0_0_15px_rgba(0,0,0,0.2)] dark:border-white/30 dark:shadow-[0_0_15px_rgba(255,255,255,0.2)] py-2.5 px-3 sm:px-4"
          }`}
      >
        <div className="flex-[1] flex items-center">
          <button
            onClick={() => {
              if (pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                window.location.href = "/";
              }
            }}
            className="flex items-center gap-2 cursor-pointer rounded-xl p-1 hover:bg-muted/50 transition-colors"
          >
            <Logo className="h-9 w-9 md:h-10 md:w-10" />
            <div className="flex flex-col items-start justify-center -mt-0.5">
              <span className="font-heading font-700 text-xl md:text-2xl tracking-wide text-foreground leading-none">
                WeColax
              </span>
              <span className="text-[9px] md:text-[10px] text-muted-foreground font-medium tracking-wide lowercase leading-tight mt-1">
                Create collaborate grow
              </span>
            </div>
          </button>
        </div>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex flex-[2] items-center justify-center gap-8">
          {!simple && (
            <>
              {renderNavLink(
                "how-it-works",
                "How It Works",
                "text-sm font-medium text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              )}
              {renderNavLink(
                "faq",
                "FAQ",
                "text-sm font-medium text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              )}
              <Link 
                href="/blog" 
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              >
                Blog
              </Link>
            </>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex-[1] flex items-center justify-end gap-2 sm:gap-3">
          <div className="hidden sm:block scale-90 origin-right">
            <ThemeToggle />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            {simple ? (
              <div className="sm:hidden scale-90">
                <ThemeToggle />
              </div>
            ) : (
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-10 h-10 flex items-center justify-center cursor-pointer rounded-full hover:bg-muted/50"
                aria-label="Toggle menu"
              >
                <div className="space-y-1.5">
                  <span
                    className={`block w-4 h-0.5 bg-foreground transition-all duration-300 ${
                      mobileOpen ? "rotate-45 translate-y-2" : ""
                    }`}
                  />
                  <span
                    className={`block w-4 h-0.5 bg-foreground transition-all duration-300 ${
                      mobileOpen ? "opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`block w-4 h-0.5 bg-foreground transition-all duration-300 ${
                      mobileOpen ? "-rotate-45 -translate-y-2" : ""
                    }`}
                  />
                </div>
              </button>
            )}
          </div>

          {!simple && (
            <>
              <div className="hidden lg:block">
                <InstallButton />
              </div>
              <Link
                href="/join/business?mode=login"
                className="hidden sm:inline-flex h-9 sm:h-10 px-4 items-center justify-center rounded-full text-sm font-medium border border-border/70 bg-background/60 hover:bg-muted transition-colors whitespace-nowrap"
              >
                Login
              </Link>
              {renderNavLink(
                "join",
                "Join Now",
                "h-9 sm:h-10 px-4 sm:px-6 inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer shadow-md shadow-primary/20"
              )}
            </>
          )}
        </div>
      </nav>

      {/* Mobile menu */}
      {!simple && (
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 bg-background/95 backdrop-blur-xl w-full max-w-4xl rounded-2xl shadow-lg mt-2 pointer-events-auto
            ${mobileOpen ? "max-h-96 opacity-100 border border-border" : "max-h-0 opacity-0 border-transparent"}`}
        >
          <div className="px-5 py-4 space-y-3">
            {renderNavLink(
              "how-it-works",
              "How It Works",
              buttonVariants({ variant: "ghost", className: "w-full justify-start text-muted-foreground hover:text-foreground cursor-pointer" })
            )}

            {renderNavLink(
              "faq",
              "FAQ",
              buttonVariants({ variant: "ghost", className: "w-full justify-start text-muted-foreground hover:text-foreground cursor-pointer" })
            )}

            <Link 
              href="/blog" 
              className={buttonVariants({ variant: "ghost", className: "w-full justify-start text-muted-foreground hover:text-foreground cursor-pointer" })}
            >
              Blog
            </Link>
            
            <div className="pt-2">
              <InstallButton />
            </div>

            <Link
              href="/join/business?mode=login"
              onClick={closeMobile}
              className={buttonVariants({ variant: "outline", size: "sm", className: "w-full font-semibold cursor-pointer" })}
            >
              Login
            </Link>
            
            {renderNavLink(
              "join",
              "Join Now",
              buttonVariants({ size: "sm", className: "w-full font-semibold cursor-pointer" })
            )}
          </div>
            <div className="px-5 pb-4">
              <div className="flex items-center justify-between pt-4 mt-2 border-t border-border">
                <span className="text-sm font-medium text-muted-foreground">Appearance</span>
                <ThemeToggle />
              </div>
            </div>
          </div>
      )}
    </div>
  );
}
