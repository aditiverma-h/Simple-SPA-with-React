// src/App.jsx
import { useEffect, useState } from 'react';
import CommentTable from './components/CommentTable';

const COMMENTS_PER_PAGE = 10;

function App() {
  const [comments, setComments] = useState([]);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Load from localStorage or fetch from API
  useEffect(() => {
    const savedComments = localStorage.getItem('comments');
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      fetch('https://jsonplaceholder.typicode.com/comments')
        .then((res) => res.json())
        .then((data) => {
          setComments(data);
          localStorage.setItem('comments', JSON.stringify(data));
        });
    }
  }, []);

  // Handle edit and save to localStorage
  const handleEdit = (id, newEmail) => {
    const updated = comments.map((comment) =>
      comment.id === id ? { ...comment, email: newEmail } : comment
    );
    setComments(updated);
    localStorage.setItem('comments', JSON.stringify(updated));
  };

  // Filter by email for search
  const filteredComments = comments.filter((comment) =>
    comment.email.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const startIndex = (currentPage - 1) * COMMENTS_PER_PAGE;
  const paginatedComments = filteredComments.slice(startIndex, startIndex + COMMENTS_PER_PAGE);
  const totalPages = Math.ceil(filteredComments.length / COMMENTS_PER_PAGE);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Comments</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by email..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1); // Reset to first page on search
        }}
        className="mb-4 px-3 py-2 border border-gray-300 rounded w-full"
      />

      {/* Table Component */}
      <CommentTable comments={paginatedComments} onEdit={handleEdit} />

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <span className="font-medium">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
