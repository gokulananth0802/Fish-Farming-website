import { useState, useRef, useEffect } from 'react';
import useLanguage from '../../hooks/useLanguage';
import './LanguageSwitcher.css';

/**
 * LanguageSwitcher — A premium dropdown component that lets users
 * browse and select from 23 Indian languages.
 */
export default function LanguageSwitcher({ variant = 'dropdown' }) {
  const {
    currentLang,
    currentLanguage,
    isChanging,
    switchLanguage,
    languages,
  } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-focus search when dropdown opens
  useEffect(() => {
    if (isOpen && searchRef.current) {
      setTimeout(() => searchRef.current?.focus(), 120);
    }
  }, [isOpen]);

  // Filter languages by search query
  const filtered = languages.filter((lang) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      lang.name.toLowerCase().includes(q) ||
      lang.nativeLabel.toLowerCase().includes(q) ||
      lang.code.toLowerCase().includes(q)
    );
  });

  const handleSelect = (code) => {
    switchLanguage(code);
    setIsOpen(false);
    setSearch('');
  };

  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
    if (isOpen) setSearch('');
  };

  // ─── Inline (compact) variant for mobile nav ───
  if (variant === 'inline') {
    return (
      <div className="lang-switcher-inline" ref={dropdownRef}>
        <button
          className="lang-inline-btn"
          onClick={toggleOpen}
          aria-label="Change language"
          aria-expanded={isOpen}
        >
          <span className="lang-globe-icon">🌐</span>
          <span className="lang-native">{currentLanguage.nativeLabel}</span>
          <span className={`lang-chevron ${isOpen ? 'open' : ''}`}>▾</span>
        </button>

        {isOpen && (
          <div className="lang-inline-dropdown">
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={`lang-inline-option ${
                  lang.code === currentLang ? 'active' : ''
                }`}
                onClick={() => handleSelect(lang.code)}
                disabled={isChanging}
              >
                <span className="lang-option-native">{lang.nativeLabel}</span>
                <span className="lang-option-name">{lang.name}</span>
                {lang.code === currentLang && <span className="lang-check">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ─── Default dropdown variant ───
  return (
    <div className="lang-switcher" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        className={`lang-trigger ${isOpen ? 'active' : ''} ${isChanging ? 'loading' : ''}`}
        onClick={toggleOpen}
        aria-label="Change language"
        aria-expanded={isOpen}
        disabled={isChanging}
      >
        <span className="lang-globe-icon">🌐</span>
        <span className="lang-current">
          <span className="lang-native">{currentLanguage.nativeLabel}</span>
          <span className="lang-code">{currentLang.toUpperCase()}</span>
        </span>
        <span className={`lang-chevron ${isOpen ? 'open' : ''}`}>▾</span>
        {isChanging && <span className="lang-spinner" />}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="lang-dropdown" role="listbox" aria-label="Select a language">
          {/* Search Bar */}
          <div className="lang-search-wrap">
            <span className="lang-search-icon">🔍</span>
            <input
              ref={searchRef}
              className="lang-search-input"
              type="text"
              placeholder="Search language..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search languages"
            />
            {search && (
              <button
                className="lang-search-clear"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Language List */}
          <div className="lang-list">
            {filtered.length === 0 && (
              <div className="lang-no-results">No languages found</div>
            )}
            {filtered.map((lang) => (
              <button
                key={lang.code}
                role="option"
                aria-selected={lang.code === currentLang}
                className={`lang-option ${lang.code === currentLang ? 'selected' : ''}`}
                onClick={() => handleSelect(lang.code)}
                disabled={isChanging}
              >
                <span className="lang-option-left">
                  <span className="lang-option-native">{lang.nativeLabel}</span>
                  <span className="lang-option-name">{lang.name}</span>
                </span>
                <span className="lang-option-right">
                  <span className="lang-option-script">{lang.script}</span>
                  {lang.code === currentLang && <span className="lang-check">✓</span>}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
