'use client';

import { useEffect } from 'react';
import { App } from '@capacitor/app';
import { useRouter } from 'next/navigation';

export default function DeepLinkHandler() {
  const router = useRouter();

  useEffect(() => {
    App.addListener('appUrlOpen', (event: any) => {
      // Example url: com.jamir.ecoexplore://auth-action?link=...
      // Firebase Auth redirects usually look like this
      const url = new URL(event.url);
      const path = url.pathname || url.hostname; // Depending on how it's formed
      
      console.log('App opened with URL:', event.url);
      
      // If it's a firebase auth redirect or similar
      if (event.url.includes('__') || event.url.includes('auth')) {
        // You might not need to do anything as Firebase JS SDK 
        // usually listens to the URL change if it's in the same window/context,
        // but for Capacitor we sometimes need to help it.
      }
    });

    return () => {
      App.removeAllListeners();
    };
  }, [router]);

  return null;
}
