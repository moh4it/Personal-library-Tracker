const BookCard = ({ book }) => (
  <div className="border p-4 rounded shadow-sm hover:shadow-md transition">
    <div className="h-40 bg-gray-100 mb-4"></div>
    <h3 className="font-bold">{book.title}</h3>
    <p className="text-sm text-gray-600">{book.author}</p>
    <span className="text-xs bg-blue-50 text-blue-800 px-2 py-1 rounded mt-2 inline-block">{book.status}</span>
  </div>
);
export default BookCard;