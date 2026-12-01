"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { registrarEventoFunil } from "@/lib/analytics";

type Props = ComponentProps<typeof Link>;

export default function TrackedLink({ onClick, ...props }: Props) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    registrarEventoFunil("cta_solicitar_escuta");
    onClick?.(event);
  }

  return <Link {...props} onClick={handleClick} />;
}
