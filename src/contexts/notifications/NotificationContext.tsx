import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface NotificationContextValue {
  notify: (message: string) => void;
}

const NotificationContext = createContext<NotificationContextValue>({
  notify: () => {},
});

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const exitTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const removeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((nextMessage: string) => {
    setMessage(nextMessage);
    setIsLeaving(false);

    if (exitTimeoutRef.current !== null) {
      clearTimeout(exitTimeoutRef.current);
    }
    if (removeTimeoutRef.current !== null) {
      clearTimeout(removeTimeoutRef.current);
    }

    exitTimeoutRef.current = setTimeout(() => {
      setIsLeaving(true);
      exitTimeoutRef.current = null;

      removeTimeoutRef.current = setTimeout(() => {
        setMessage(null);
        removeTimeoutRef.current = null;
      }, 250);
    }, 2500);
  }, []);

  useEffect(
    () => () => {
      if (exitTimeoutRef.current !== null) {
        clearTimeout(exitTimeoutRef.current);
      }
      if (removeTimeoutRef.current !== null) {
        clearTimeout(removeTimeoutRef.current);
      }
    },
    [],
  );

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      {message === null ? null : (
        <output
          className={`cart-notification${isLeaving ? ' cart-notification--leaving' : ''}`}
          aria-live="polite"
        >
          {message}
        </output>
      )}
    </NotificationContext.Provider>
  );
}

export function useNotification(): NotificationContextValue {
  return useContext(NotificationContext);
}
