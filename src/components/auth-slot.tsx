import { Link } from "@tanstack/react-router";
import { authEnabled, signOut } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

export function AuthSlot() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) {
    return (
      <div
        className="size-8 shrink-0 animate-pulse rounded-full bg-surface-2"
        aria-hidden="true"
      />
    );
  }
  if (!user) {
    return (
      <Link
        to="/login"
        className="inline-flex h-8 items-center rounded-md border border-border bg-surface px-3 text-sm font-medium text-fg hover:bg-surface-2"
      >
        Sign in
      </Link>
    );
  }

  const label = user.displayName ?? user.primaryEmail ?? "Account";
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-2">
      {user.profileImageUrl ? (
        <img
          src={user.profileImageUrl}
          alt=""
          className="size-7 rounded-full object-cover"
        />
      ) : (
        <span className="grid size-7 place-items-center rounded-full bg-surface-2 text-xs font-medium text-fg">
          {label.charAt(0).toUpperCase()}
        </span>
      )}
      <span className="hidden max-w-28 truncate text-sm font-medium text-fg sm:inline">
        {label}
      </span>
      {authEnabled ? (
        <button
          type="button"
          onClick={() => void signOut()}
          className="text-xs text-muted underline-offset-4 hover:text-fg hover:underline"
        >
          Sign out
        </button>
      ) : null}
    </div>
  );
}
