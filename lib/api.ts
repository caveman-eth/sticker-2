import type { EthFollowUserDetails } from "@/types/ethfollow";

const API_BASE_URL = "https://api.ethfollow.xyz/api/v1";

export async function fetchEnsDetails(
  ensName: string
): Promise<EthFollowUserDetails> {
  const response = await fetch(`${API_BASE_URL}/users/${ensName}/details`);

  if (!response.ok) {
    throw new Error(`Failed to fetch ENS details: ${response.statusText}`);
  }

  return response.json();
}

