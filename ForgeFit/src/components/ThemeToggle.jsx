export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
      <span className="theme-icon" aria-hidden="true">{dark ? '☼' : '◐'}</span>
      <span className="toggle-label">{dark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
