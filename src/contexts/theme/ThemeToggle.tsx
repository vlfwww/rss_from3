import { useTheme } from './ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Dark theme"
      aria-checked={theme === 'dark'}
    >
      <span className="theme-toggle__label">{theme === 'dark' ? 'Dark' : 'Light'}</span>
      <span className="theme-toggle__track" aria-hidden="true">
        <span className="theme-toggle__thumb" />
      </span>
    </button>
  );
}
