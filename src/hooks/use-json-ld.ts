import { useEffect } from "react";

// lib.dom.d.ts has no Trusted Types yet; only the one member we use.
declare global {
  interface Window {
    trustedTypes?: {
      createPolicy(
        name: string,
        rules: { createScript(input: string): string }
      ): { createScript(input: string): string };
    };
  }
}

/**
 * Trusted Types policy for JSON-LD. `createScript` only returns the string if it
 * parses as JSON, so the policy can never mint executable script — narrow enough
 * to keep `require-trusted-types-for 'script'` meaningful.
 */
const policy = window.trustedTypes?.createPolicy("json-ld", {
  createScript: (json: string) => {
    JSON.parse(json); // throws -> assignment is rejected
    return json;
  },
});

/**
 * Appends a JSON-LD <script> to <head> and removes it on unmount.
 *
 * Built by hand rather than rendered as JSX because react-dom creates <script>
 * elements via `div.innerHTML = "<script></script>"` and react-dom 18 has no
 * Trusted Types integration, so any React-rendered <script> is blocked under
 * `require-trusted-types-for 'script'`.
 */
export function useJsonLd(data?: Record<string, unknown>) {
  const json = data ? JSON.stringify(data) : null;

  useEffect(() => {
    if (!json) return;
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = policy ? policy.createScript(json) : json;
    document.head.appendChild(el);
    return () => el.remove();
  }, [json]);
}
