import { EarlyCommunity } from "@/components/sections/early-community";
import { fetchCommunityStats } from "@/lib/api";

const BASELINE_CREATORS = 142;
const BASELINE_BUSINESSES = 38;

export async function EarlyCommunityData() {
  const stats = await fetchCommunityStats();

  return (
    <EarlyCommunity
      creatorCount={stats?.creatorCount ?? BASELINE_CREATORS}
      businessCount={stats?.businessCount ?? BASELINE_BUSINESSES}
    />
  );
}
