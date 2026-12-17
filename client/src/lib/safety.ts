const BLOCKED_MEMBERS_KEY = 'mpuza-blocked-members';
const BLOCKED_MEMBERS_EVENT = 'mpuza:blocked-members';

export function getBlockedMemberIds(): string[] {
  try {
    const raw = localStorage.getItem(BLOCKED_MEMBERS_KEY);
    if (!raw) return [];
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function isBlockedMember(id: string): boolean {
  return getBlockedMemberIds().includes(id);
}

function saveBlockedMemberIds(ids: string[]): string[] {
  const uniqueIds = [...new Set(ids)];
  localStorage.setItem(BLOCKED_MEMBERS_KEY, JSON.stringify(uniqueIds));
  window.dispatchEvent(new CustomEvent(BLOCKED_MEMBERS_EVENT, { detail: uniqueIds }));
  return uniqueIds;
}

export function blockMember(id: string): string[] {
  return saveBlockedMemberIds([...getBlockedMemberIds(), id]);
}

export function unblockMember(id: string): string[] {
  return saveBlockedMemberIds(getBlockedMemberIds().filter((blockedId) => blockedId !== id));
}

export function onBlockedMembersChange(callback: (ids: string[]) => void): () => void {
  const handler = (event: Event) => {
    const ids = (event as CustomEvent<unknown>).detail;
    if (Array.isArray(ids)) callback(ids.filter((id): id is string => typeof id === 'string'));
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== BLOCKED_MEMBERS_KEY) return;
    const ids = getBlockedMemberIds();
    callback(ids);
    let previousIds: string[] = [];
    try {
      const previous: unknown = event.oldValue ? JSON.parse(event.oldValue) : [];
      if (Array.isArray(previous)) previousIds = previous.filter((id): id is string => typeof id === 'string');
    } catch {
      previousIds = [];
    }
    for (const id of ids) {
      if (!previousIds.includes(id)) {
        window.dispatchEvent(new CustomEvent('mpuza:peer-blocked', { detail: { id } }));
      }
    }
  };
  window.addEventListener(BLOCKED_MEMBERS_EVENT, handler);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(BLOCKED_MEMBERS_EVENT, handler);
    window.removeEventListener('storage', onStorage);
  };
}
