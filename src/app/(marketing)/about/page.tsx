import type { Metadata } from "next";

export const metadata: Metadata = { title: "O nas" };

export default function AboutPage() {
  return (
    <>
      <h1>O nas</h1>
      <p>Blogownik to blog o frontendzie. Piszemy o React, Next.js i TypeScript, pokazując, jak wykorzystać je w praktyce.</p>
    </>
  );
}
