import { cleanup, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from './ThemeContext';
import { ThemeToggle } from './ThemeToggle';

function getThemeSwitch() {
  return screen.getByRole('switch', { name: 'Dark theme' });
}

function renderThemeToggle() {
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
}

describe('Theme Context', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('starts with the saved theme and applies it to the document', () => {
    localStorage.setItem('mini-shop-theme', 'dark');
    renderThemeToggle();

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(getThemeSwitch()).toHaveAttribute('aria-checked', 'true');
    expect(getThemeSwitch()).toHaveTextContent('Dark');
  });

  it('toggles the theme and persists the choice', async () => {
    const user = userEvent.setup();
    renderThemeToggle();

    await user.click(getThemeSwitch());

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('mini-shop-theme')).toBe('dark');
    expect(getThemeSwitch()).toHaveAttribute('aria-checked', 'true');
    expect(getThemeSwitch()).toHaveTextContent('Dark');
  });

  it('defaults to light when no saved theme exists', () => {
    renderThemeToggle();

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('throws when useTheme is used outside ThemeProvider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within ThemeProvider',
    );
  });
});
