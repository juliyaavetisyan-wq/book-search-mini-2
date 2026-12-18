import { useRef } from 'react';

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);

  function handleClear() {
    onChange('');
    inputRef.current?.focus(); // ֆոկուսը վերադարձնում ենք դաշտին
  }

  return (
    <div className="search">
      <input
        ref={inputRef}
        type="search"
        aria-label="Որոնում"
        placeholder="Որոնել վերնագրով կամ հեղինակով…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" className="btn" onClick={handleClear} disabled={!value}>
        Մաքրել
      </button>
    </div>
  );
}
