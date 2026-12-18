import { useMemo, useState } from 'react';
import { BOOKS } from './data.js';
import SearchBar from './components/SearchBar.jsx';
import Filters from './components/Filters.jsx';
import SortSelect from './components/SortSelect.jsx';
import Stats from './components/Stats.jsx';
import BookList from './components/BookList.jsx';

// Փոքրատառ և առանց ավելորդ բացատների
const normalize = (text) => text.trim().replace(/\s+/g, ' ').toLocaleLowerCase('hy');

export default function App() {
  // State-ում պահում ենք միայն պայմանները, ոչ թե զտված ցուցակը
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('title-asc');

  // Որոնում → զտում → դասավորում (սկզբնական զանգվածը չի փոփոխվում)
  const results = useMemo(() => {
    const q = normalize(query);
    const limit = maxPrice === '' ? Infinity : Number(maxPrice);

    const filtered = BOOKS.filter(
      (book) =>
        (normalize(book.title).includes(q) || normalize(book.author).includes(q)) &&
        (genre === 'all' || book.genre === genre) &&
        (!onlyAvailable || book.stock > 0) &&
        book.price <= limit,
    );

    const byTitle = (a, b) => a.title.localeCompare(b.title, 'hy');
    const comparators = {
      'title-asc': byTitle,
      'title-desc': (a, b) => byTitle(b, a),
      'price-asc': (a, b) => a.price - b.price || byTitle(a, b),
      'price-desc': (a, b) => b.price - a.price || byTitle(a, b),
      'rating-desc': (a, b) => b.rating - a.rating || byTitle(a, b),
    };
    return [...filtered].sort(comparators[sortBy]);
  }, [query, genre, onlyAvailable, maxPrice, sortBy]);

  function resetAll() {
    setQuery('');
    setGenre('all');
    setOnlyAvailable(false);
    setMaxPrice('');
    setSortBy('title-asc');
  }

  return (
    <main className="app">
      <h1>Գրքերի որոնում և դասավորում</h1>

      <SearchBar value={query} onChange={setQuery} />

      <div className="toolbar">
        <Filters
          genre={genre}
          onGenreChange={setGenre}
          onlyAvailable={onlyAvailable}
          onOnlyAvailableChange={setOnlyAvailable}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
        />
        <SortSelect value={sortBy} onChange={setSortBy} />
        <button type="button" className="btn" onClick={resetAll}>Չեղարկել</button>
      </div>

      <Stats books={results} />
      <BookList books={results} highlight={query} />
    </main>
  );
}
