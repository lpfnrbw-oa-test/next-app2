"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function WorkspacePage() {
  const { data: session, status } = useSession();
  const user = session?.user;

  if (status === "loading") {
    return <main className="shell"><section className="content"><article className="card"><div className="eyebrow">Workspace</div><h2>Loading</h2></article></section></main>;
  }

  return (
    <main className="shell">
      <aside className="intro">
        <div><div className="brand">Access Studio</div><h1>Workspace unlocked.</h1><p>This route is available only after a successful Keycloak sign-in.</p></div>
        <div className="status">Authenticated session required</div>
      </aside>
      <section className="content">
        <article className="card">
          <div className="eyebrow">Secure workspace</div>
          <h2>Access granted</h2>
          <p>{user?.name ?? user?.email ?? "Your account"} is signed in. No roles or permissions are evaluated by this application.</p>
          <div className="actions">
            <Link className="button" href="/">Return home</Link>
            <button className="secondary" type="button" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>
          </div>
        </article>
      </section>
    </main>
  );
}
