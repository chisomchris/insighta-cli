import pkceChallenge from "pkce-challenge";

export async function generate() {
  return await pkceChallenge();
}
