const OPTIONS = [
  { value: 'title-asc', label: 'Վերնագիր (Ա → Ֆ)' },
  { value: 'title-desc', label: 'Վերնագիր (Ֆ → Ա)' },
  { value: 'price-asc', label: 'Գին (աճման կարգով)' },
  { value: 'price-desc', label: 'Գին (նվազման կարգով)' },
  { value: 'rating-desc', label: 'Վարկանիշ (բարձրից)' },
];

export default function SortSelect({ value, onChange }) {
  return (
    <label>
      Դասավորել
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}
