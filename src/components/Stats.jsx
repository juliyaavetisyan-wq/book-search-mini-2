export const formatPrice = (n) => `${n.toLocaleString('hy-AM')} ֏`;

// Հաշվարկ գտնված գրքերի համար
export default function Stats({ books }) {
  const count = books.length;
  const sum = books.reduce((acc, b) => acc + b.price, 0);
  const average = count ? Math.round(sum / count) : 0;
  const min = count ? Math.min(...books.map((b) => b.price)) : 0;
  const max = count ? Math.max(...books.map((b) => b.price)) : 0;
  const stockValue = books.reduce((acc, b) => acc + b.price * b.stock, 0);

  return (
    <section className="stats">
      <div><span>Գտնվել է</span><strong>{count}</strong></div>
      <div><span>Միջին գին</span><strong>{formatPrice(average)}</strong></div>
      <div><span>Ամենաէժան / թանկ</span><strong>{count ? `${formatPrice(min)} – ${formatPrice(max)}` : '—'}</strong></div>
      <div><span>Պահեստի արժեք</span><strong>{formatPrice(stockValue)}</strong></div>
    </section>
  );
}
