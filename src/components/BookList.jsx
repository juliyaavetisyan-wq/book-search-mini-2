import BookCard from './BookCard.jsx';

export default function BookList({ books, highlight }) {
  if (books.length === 0) {
    return <p className="empty">Ըստ տրված պայմանների գրքեր չեն գտնվել։</p>;
  }
  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} highlight={highlight} />
      ))}
    </div>
  );
}
