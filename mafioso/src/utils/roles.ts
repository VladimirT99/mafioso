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
 * - 1 Mafia for 4–6 players
 * - 2 Mafia for 7–10 players
 * - Detective for 5+
 * - Doctor for 6+
 */
export function buildRolePool(playerCount: number): Role[] {
  if (playerCount < 4) {
    // Still allow testing, but warn in UI later if you want.
    return Array.from({ length: playerCount }, () => 'Town');
  }

  const mafiaCount =
    playerCount <= 6 ? 1 :
    playerCount <= 10 ? 2 :
    Math.max(2, Math.floor(playerCount / 4)); // simple scaling

  const includeDetective = playerCount >= 5;
  const includeDoctor = playerCount >= 6;

  const roles: Role[] = [];

  for (let i = 0; i < mafiaCount; i++) roles.push('Mafia');
  if (includeDetective) roles.push('Detective');
  if (includeDoctor) roles.push('Doctor');

  while (roles.length < playerCount) roles.push('Town');

  return shuffle(roles);
}

export function assignRoles(playerNames: string[]): PlayerRole[] {
  const pool = buildRolePool(playerNames.length);
  const shuffledNames = shuffle(playerNames);

  return shuffledNames.map((name, idx) => ({
    name,
    role: pool[idx],
  }));
}
