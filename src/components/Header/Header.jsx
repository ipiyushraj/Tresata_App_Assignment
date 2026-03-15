import './Header.css';

const Header = ({ title, onBack }) => {
  return (
    <header className="header">
      {onBack && (
        <button className="header__back" onClick={onBack} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}
      <h1 className="header__title">{title}</h1>
    </header>
  );
};

export default Header;
