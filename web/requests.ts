const { origin, pathname } = window.location;
const BASE_URL = `${origin}${pathname}`.replace(/\/$/, "");

export async function getLookup(text: string) {
    const lookupResponse = await fetch(`${BASE_URL}/api/lookup?text=${encodeURIComponent(text)}`);
    const lookupResult = await lookupResponse.json();

    return lookupResult;
}

// Recent replies need the tool's ADMIN_TOKEN. It's kept for this browser tab only.
export const getToken = () => sessionStorage.getItem("adminToken") ?? "";
export const setToken = (token: string) => sessionStorage.setItem("adminToken", token);

export async function getRecent() {
    const recentResponse = await fetch(`${BASE_URL}/api/recent`, { headers: { Authorization: `Bearer ${getToken()}` } });
    const recentResult = await recentResponse.json();

    return recentResponse.ok ? { recent: recentResult } : { error: recentResult.error };
}
