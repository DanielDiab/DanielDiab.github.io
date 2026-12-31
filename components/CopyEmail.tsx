"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

export default function CopyEmail({ email, t }: { email: string; t: { copy: string; copied: string; copyBlocked: string } }) {
  const [msg, setMsg] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMsg(t.copied);
      track("email-copy");
    } catch {
      setMsg(t.copyBlocked);
    }
    setTimeout(() => setMsg(""), 2200);
  };
  return (
    <>
      <button type="button" className="btn btn-solid" onClick={copy}>{t.copy}</button>
      <span className="toast" role="status" aria-live="polite">{msg}</span>
    </>
  );
}
