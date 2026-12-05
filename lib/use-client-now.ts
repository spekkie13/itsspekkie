import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

// The current time once hydrated; null on the server and during hydration, so anything based on the
// clock (today's day, streams that have ended) renders the same first frame as the server HTML.
export function useClientNow(): Date | null {
    const isClient = useSyncExternalStore(noSubscribe, () => true, () => false);
    return isClient ? new Date() : null;
}
