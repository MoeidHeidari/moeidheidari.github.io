"use client";

import { HStack, IconButton } from "@chakra-ui/react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import NextLink from "next/link";
import { LuMenu, LuX } from "react-icons/lu";
import { ColorModeButton } from "src/components/ui/color-mode";

const links = [
  { name: "Home", href: "/" },
  { name: "Writing", href: "/blog" },
  { name: "Publications", href: "/publications" },
  { name: "Mentorship", href: "/mentorship" },
  { name: "Open source", href: "/opensource" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navigationLinks = links.map((link) => {
    const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));
    return (
      <NextLink
        key={link.href}
        href={link.href}
        className="nav-link"
        aria-current={active ? "page" : undefined}
        onClick={() => setIsMenuOpen(false)}
      >
        {link.name}
      </NextLink>
    );
  });

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-row">
        <NextLink href="/" className="nav-brand" onClick={() => setIsMenuOpen(false)}>
          <span>Moeid Heidari</span>
        </NextLink>

        <div className="nav-links">{navigationLinks}</div>

        <HStack gap={1}>
          <ColorModeButton />
          <IconButton
            display={{ base: "inline-flex", md: "none" }}
            onClick={() => setIsMenuOpen((open) => !open)}
            variant="ghost"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            size="sm"
          >
            {isMenuOpen ? <LuX /> : <LuMenu />}
          </IconButton>
        </HStack>
      </div>
      <div id="mobile-navigation" className="mobile-nav" data-open={isMenuOpen}>
        {navigationLinks}
      </div>
    </nav>
  );
}
