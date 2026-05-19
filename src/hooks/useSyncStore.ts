'use client';

import { useEffect, useRef } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/components/auth/AuthProvider';
import { useStore } from '@/store/useStore';

export function useSyncStore() {
  const { user } = useAuth();
  const { xp, level, streak, completedLessons, tutorRequestCount, lastRequestDate, setAll, resetProgress } = useStore();
  const initialSyncDone = useRef(false);
  const currentUserId = useRef<string | null>(null);

  // Handle User Change (Login/Logout)
  useEffect(() => {
    if (user?.uid !== currentUserId.current) {
      if (!user) {
        // User logged out, clear local storage progress
        resetProgress();
        initialSyncDone.current = false;
      } else {
        // User logged in (or changed), reset sync flag to trigger fetch
        initialSyncDone.current = false;
      }
      currentUserId.current = user?.uid || null;
    }
  }, [user, resetProgress]);

  // Initial fetch from Firestore on login
  useEffect(() => {
    if (user && !initialSyncDone.current) {
      const fetchUserData = async () => {
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const data = docSnap.data();
            setAll({
              xp: data.xp ?? 0,
              level: data.level ?? 1,
              streak: data.streak ?? 0,
              completedLessons: data.completedLessons ?? [],
              tutorRequestCount: data.tutorRequestCount ?? 0,
              lastRequestDate: data.lastRequestDate ?? null,
            });
          } else {
            // New user, initialize their doc in Firestore with clean progress
            // (resetProgress was already called above if they just logged in)
            await setDoc(docRef, {
              xp,
              level,
              streak,
              completedLessons,
              tutorRequestCount,
              lastRequestDate,
              updatedAt: new Date().toISOString(),
            });
          }
          initialSyncDone.current = true;
        } catch (error) {
          console.error("Error fetching user data from Firestore", error);
        }
      };

      fetchUserData();
    }
  }, [user, setAll, xp, level, streak, completedLessons, tutorRequestCount, lastRequestDate]);

  // Sync to Firestore on local changes
  useEffect(() => {
    if (user && initialSyncDone.current) {
      const syncToFirestore = async () => {
        try {
          const docRef = doc(db, 'users', user.uid);
          await setDoc(docRef, {
            xp,
            level,
            streak,
            completedLessons,
            tutorRequestCount,
            lastRequestDate,
            updatedAt: new Date().toISOString(),
          }, { merge: true });
        } catch (error) {
          console.error("Error syncing data to Firestore", error);
        }
      };

      // Debounce sync to avoid too many writes
      const timeoutId = setTimeout(syncToFirestore, 2000);
      return () => clearTimeout(timeoutId);
    }
  }, [xp, level, streak, completedLessons, tutorRequestCount, lastRequestDate, user]);
}
