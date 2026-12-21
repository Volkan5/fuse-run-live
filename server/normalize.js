// Turns tiktok-live-connector messages into plain values. v2.6 (proto v3) renamed most fields; older names are kept as fallbacks.
export const userName = (d) => d.user?.displayId || d.user?.uniqueId || d.uniqueId || d.user?.nickname || 'izleyici';

// null while a gift streak is still running, so a combo is counted once, when it ends
export function readGift(d) {
  const g = d.gift || d.giftDetails || {}, ext = d.extendedGiftInfo || {};
  const type = Number(g.type ?? g.giftType ?? d.giftType ?? ext.type ?? 0);
  if (type === 1 && !Number(d.repeatEnd)) return null;
  return {
    user: userName(d),
    name: g.name || g.giftName || ext.name || d.giftName || `gift#${d.giftId}`,
    diamonds: Number(g.diamondCount || ext.diamond_count || d.diamondCount) || 1,
    count: Number(d.repeatCount) || 1,
  };
}
export const readLike = (d) => ({ user: userName(d), count: Number(d.count ?? d.likeCount) || 1 });
