export function getRedirect() {
  const path = new URLSearchParams(window.location.search).get("redirect");
  const safe = path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\");
  return safe ? path : "/";
}