import { useEffect, useState } from 'react';
import { getBooks } from '../../api/bookApi';
import BookCard from '../../components/books/BookCard';
import Loader from '../../components/common/Loader';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getBooks();
        setBooks(response.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {books.map(book => <BookCard key={book.id} book={book} />)}
    </div>
  );
};
export default BookList;