// EthFollow API Response Types
export interface EthFollowUserDetails {
  address: string;
  ens: {
    name: string;
    avatar: string;
    records: {
      avatar: string;
      "com.github"?: string;
      "com.twitter"?: string;
      description: string;
      header: string;
      name: string;
      status?: string;
    };
    updated_at: string;
  };
  ranks: {
    mutuals_rank: string;
    followers_rank: string;
    following_rank: string;
    top8_rank: string;
    blocks_rank: number | string;
  };
  primary_list: string;
}

export interface StickerData {
  ensName: string;
  displayName: string;
  avatar: string;
  header: string;
  description: string;
}

