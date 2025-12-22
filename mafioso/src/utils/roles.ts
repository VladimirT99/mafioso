import { Role, PlayerRole } from '../types/game';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * V1 defaults (simple + balanced enough):
 * - 1 Killer up to 10 players
 * - 2 Killers for 11 players
 * - 3 Killers for 15+
 * - 4 Killers for 20+
 * - Cop for 5+
 * - Healer for 6+
 * - Silencer for 8+
 */
export function buildRolePool(playerCount: number): Role[] {
  if (playerCount < 4) {
    // Still allow testing, but warn in UI later if you want.
    return Array.from({ length: playerCount }, () => 'Villager');
  }

  const killerCount =
    playerCount <= 10 ? 1 :
    Math.max(2, Math.floor(playerCount / 5)); // simple scaling

  const includeDetective = playerCount >= 5;
  const includeDoctor = playerCount >= 6;
  const includeSilencer = playerCount >=8;

  const roles: Role[] = [];

  for (let i = 0; i < killerCount; i++) roles.push('Killer');
  if (includeDetective) roles.push('Cop');
  if (includeDoctor) roles.push('Healer');
  if (includeSilencer) roles.push('Silencer');

  while (roles.length < playerCount) roles.push('Villager');

  return shuffle(roles);
}

export function assignRoles(playerNames: string[]): PlayerRole[] {
  const pool = buildRolePool(playerNames.length);

  return playerNames.map((name, idx) => ({
    name,
    role: pool[idx],
  }));
}
