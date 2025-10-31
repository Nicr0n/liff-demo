"use client";
import { useLIFF } from "@/providers/liff-provider";

export default function Home() {
  const { liff, liffError } = useLIFF();

  return (
    <div>
      <h1>create-liff-app</h1>
      {liff && <p>LIFF init succeeded.</p>}
      {liffError && (
        <>
          <p>LIFF init failed.</p>
          <p>
            <code>{liffError}</code>
          </p>
        </>
      )}
      <a
        href="https://developers.line.biz/ja/docs/liff/"
        target="_blank"
        rel="noreferrer"
      >
        LIFF Documentation
      </a>
    </div>
  );
}
