'use client';

import { useSyncStore } from '@/hooks/useSyncStore';

export default function SyncHandler() {
  useSyncStore();
  return null;
}
