interface NotificationOutputProps {
  message: string;
  isLeaving: boolean;
}

export function NotificationOutput({ message, isLeaving }: NotificationOutputProps) {
  return (
    <output
      className={`cart-notification${isLeaving ? ' cart-notification--leaving' : ''}`}
      aria-live="polite"
    >
      {message}
    </output>
  );
}
