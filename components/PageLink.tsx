"use client";

import Link from "next/link";
import { withRef } from "@/lib/analytics";
import { existsIn, linkTo, type Locale, type PageId } from "@/lib/i18n/locales";

// A link to one of the site's pages, in the reader's language when that page has it and in English when it doesn't.
// Crossing languages loads a new document, so that link carries the ?ref= code the page keeps in memory.

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { locale: Locale; page: PageId; /** with its # */ hash?: string; [data: `data-${string}`]: string };

export default function PageLink({ locale, page, hash = "", children, ...rest }: Props) {
  const href = linkTo(locale, page) + hash;
  if (existsIn(locale, page)) return <Link href={href} {...rest}>{children}</Link>;
  const carry = (e: React.SyntheticEvent<HTMLAnchorElement>) => { e.currentTarget.href = withRef(href); };
  return <a href={href} hrefLang="en" onPointerDown={carry} onClick={carry} {...rest}>{children}</a>;
}
