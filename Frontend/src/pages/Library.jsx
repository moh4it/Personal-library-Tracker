import { getBooks } from '../api/bookApi';
import { useData } from '..//hooks/useApi';
import BookCard from '../components/books/BookCard';
import Loader from '../components/common/Loader';

const Library = () => {
  const { data: books, loading } = useData(getBooks);

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Library</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {books?.map(book => <BookCard key={book.id} book={book} />)}
      </div>
    </div>
  );
};
export default Library;