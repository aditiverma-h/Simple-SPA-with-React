// src/components/CommentTable.jsx
import { useState } from 'react';

function CommentTable({ comments, onEdit }) {
  const [editId, setEditId] = useState(null);
  const [editEmail, setEditEmail] = useState('');

  const handleEdit = (id, currentEmail) => {
    setEditId(id);
    setEditEmail(currentEmail);
  };

  const handleSave = (id) => {
    onEdit(id, editEmail);
    setEditId(null);
  };

  return (
    <table className="min-w-full border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">Name</th>
          <th className="border p-2">Email (Editable)</th>
          <th className="border p-2">Body</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {comments.map((comment) => (
          <tr key={comment.id}>
            <td className="border p-2">{comment.name}</td>
            <td className="border p-2">
              {editId === comment.id ? (
                <input
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="border px-2 py-1 rounded"
                />
              ) : (
                comment.email
              )}
            </td>
            <td className="border p-2">{comment.body}</td>
            <td className="border p-2">
              {editId === comment.id ? (
                <button onClick={() => handleSave(comment.id)} className="text-green-600">Save</button>
              ) : (
                <button onClick={() => handleEdit(comment.id, comment.email)} className="text-blue-600">Edit</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CommentTable;
