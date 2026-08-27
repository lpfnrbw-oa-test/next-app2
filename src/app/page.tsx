"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

export default function HomePage() {
  const { data: session, status } = useSession();
  const user = session?.user;

  return (
    <main className="shell">
      <aside className="intro">
        <div>
          <div className="brand">Access Studio</div>
          <h1>One realm. Another app.</h1>
          <p>This independent application signs in through the same Keycloak realm as the main service.</p>
        </div>
        <div className="status">{status === "loading" ? "Checking session" : user ? "Session active" : "Ready to sign in"}</div>
      </aside>
      <section className="content">
        {status === "loading" ? <LoadingCard /> : user ? <SignedInCard user={user} /> : <SignedOutCard />}
      </section>
    </main>
  );
}

function LoadingCard() {
  return <article className="card"><div className="eyebrow">Authentication</div><h2>Checking your session</h2><p>Please wait a moment.</p></article>;
}

function SignedOutCard() {
  return (
    <article className="card">
      <div className="eyebrow">Authentication test</div>
      <h2>Sign in with Keycloak</h2>
      <p>Use a user that already exists in the shared realm to verify cross-application sign-in.</p>
      <div className="actions"><button type="button" onClick={() => signIn("keycloak", { callbackUrl: "/" })}>Continue to Keycloak</button></div>
    </article>
  );
}

function SignedInCard({ user }: { user: { name?: string | null; email?: string | null } }) {
  return (
    <article className="card">
      <div className="eyebrow">Authentication confirmed</div>
      <h2>Welcome back</h2>
      <p>The identity below was supplied by the shared Keycloak realm.</p>
      <dl className="profile">
        <div><dt>Name</dt><dd>{user.name ?? "Not provided"}</dd></div>
        <div><dt>Email</dt><dd>{user.email ?? "Not provided"}</dd></div>
      </dl>
      <div className="actions">
        <Link className="button" href="/workspace">Open workspace</Link>
        <button className="secondary" type="button" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>
      </div>
    </article>
  );
}
