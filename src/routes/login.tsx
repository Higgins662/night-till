import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="w-full max-w-sm">
        <p className="text-xs font-semibold tracking-widest text-amber uppercase">Night Till</p>
        <h1 className="mt-2 font-display text-4xl text-balance text-paper">The till wants a name.</h1>
        <p className="mt-3 text-pretty leading-relaxed text-stone">
          The first night is on the house. After that, sign in so the crumbs and the codex
          follow you home.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          {authEnabled
            ? GROK_PROVIDERS.map((provider) => (
                <button
                  key={provider.providerId}
                  type="button"
                  onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
                  className="min-h-12 rounded-full bg-night-2 px-5 font-semibold text-paper"
                >
                  Continue with {provider.label}
                </button>
              ))
            : (
              <p className="text-sm text-stone">Sign-in is still off.</p>
            )}
        </div>
        <Link to="/" className="mt-6 inline-block text-sm text-stone">
          Back to the kiosk
        </Link>
      </div>
    </main>
  );
}
