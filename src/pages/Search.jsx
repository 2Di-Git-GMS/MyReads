import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import * as BooksAPI from "../BooksAPI";
import Book from "../components/Book";

function Search({ books, onUpdateShelf }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isActive = true;
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setResults([]);
      setIsLoading(false);
      return undefined;
    }

    setIsLoading(true);

    BooksAPI.search(trimmedQuery, 20)
      .then((searchResults) => {
        if (!isActive) return;
        setResults(Array.isArray(searchResults) ? searchResults : []);
      })
      .catch((err) => {
        if (!isActive) return;
        console.error("Search failed:", err);
        setResults([]);
      })
      .finally(() => {
        if (!isActive) return;
        setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [query]);

  const resultsWithShelf = useMemo(() => {
    const shelfByBookId = new Map(
      (books ?? []).map((book) => [book.id, book.shelf])
    );

    return results.map((book) => ({
      ...book,
      shelf: shelfByBookId.get(book.id) ?? "none",
    }));
  }, [books, results]);

  return (
    <div className="search-books">
      <div className="search-books-bar">
        <Link className="close-search" to="/">
          Close
        </Link>
        <div className="search-books-input-wrapper">
          <input
            type="text"
            placeholder="Search by title, author, or ISBN"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <div className="search-books-results">
        {isLoading ? (
          <p>Searching...</p>
        ) : (
          <ol className="books-grid">
            {resultsWithShelf.map((book) => (
              <Book key={book.id} book={book} onUpdateShelf={onUpdateShelf} />
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

export default Search;
