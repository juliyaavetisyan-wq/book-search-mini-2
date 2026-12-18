import { GENRES } from '../data.js';

export default function Filters({ genre, onGenreChange, onlyAvailable, onOnlyAvailableChange, maxPrice, onMaxPriceChange }) {
  const priceError = maxPrice !== '' && Number(maxPrice) < 0;

  return (
    <>
      <label>
        Ժանր
        <select value={genre} onChange={(e) => onGenreChange(e.target.value)}>
          <option value="all">Բոլորը</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </label>

      <label>
        Առավելագույն գին
        <input
          type="number"
          min="0"
          placeholder="առանց սահմանի"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
        />
        {priceError && <small className="error">Գինը չի կարող բացասական լինել</small>}
      </label>

      <label className="check">
        <input type="checkbox" checked={onlyAvailable} onChange={(e) => onOnlyAvailableChange(e.target.checked)} />
        Միայն առկաները
      </label>
    </>
  );
}
