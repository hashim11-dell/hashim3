import Image from "next/image";
import React from "react";

export default function HomePage() {
  return (
    <section>
      <div className="hero">
        <div>
          <h2 style={{ marginBottom: 12 }}>Welcome to My Next.js 15 Site</h2>
          <div className="card">
            <p>
              Ye ek simple starter template hai jo <strong>src/app</strong> directory,
              <strong>page.tsx</strong> aur global CSS use karta hai.
            </p>
            <ul style={{ marginTop: 12 }}>
              <li>Home, About aur Contact pages</li>
              <li>TypeScript (`.tsx` files)</li>
              <li>Simple responsive layout</li>
            </ul>
          </div>
        </div>

        <div>
          {/* place image file public/hero.jpg in your public folder */}
          <Image src="/pic2.jpg" alt="Hero" width={200} height={200} style={{ borderRadius: 12 }} />
        </div>
      </div>
    </section>
  );
}
