import { formatPrice } from './Stats.jsx';

// Ընդգծում է որոնման համընկնող մասը
function Highlight({ text, query }) {
  const q = query.trim().toLocaleLowerCase('hy');
  const index = q ? text.toLocaleLowerCase('hy').indexOf(q) : -1;
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + q.length)}</mark>
      {text.slice(index + q.length)}
    </>
  );
}

export default function BookCard({ book, highlight = '' }) {
  const available = book.stock > 0;
  return (
    <article className="card">
      <h3><Highlight text={book.title} query={highlight} /></h3>
      <p className="muted"><Highlight text={book.author} query={highlight} /></p>
      <p><span className="tag">{book.genre}</span> ★ {book.rating}</p>
      <p className="price">{formatPrice(book.price)}</p>
      <p className={available ? 'ok' : 'out'}>{available ? `Առկա է (${book.stock})` : 'Առկա չէ'}</p>
    </article>
  );
}
