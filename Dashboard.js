import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getBook, updateBook } from '../api';
import './BookForm.css';

const GENRES = ['fiction', 'non-fiction', 'science', 'history', 'technology', 'biography', 'other'];

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await getBook(id);
        setFormData({
          title: data.title,
          author: data.author,
          genre: data.genre,
          description: data.description || '',
          published_year: data.published_year,
          isbn: data.isbn,
          is_available: data.is_available,
        });
      } catch (err) {
        setError('Book not found.');
      } finally {
        setFetching(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
    setError('');
  };

  const validate = () => {
    if (!formData.title.trim()) return 'Title is required.';
    if (!formData.author.trim()) return 'Author is required.';
    if (!formData.published_year) return 'Published year is required.';
    const yr = parseInt(formData.published_year);
    if (isNaN(yr) || yr < 1000 || yr > new Date().getFullYear()) return 'Enter a valid published year.';
    if (!formData.isbn.trim()) return 'ISBN is required.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    try {
      await updateBook(id, { ...formData, published_year: parseInt(formData.published_year) });
      setSuccess('Book updated successfully!');
      setTimeout(() => navigate('/books'), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="spinner"></div>;
  if (!formData) return <div className="page-container"><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">✏️ Edit Book</h1>
        <Link to="/books" className="btn btn-outline">← Back to Books</Link>
      </div>

      <div className="form-card">
        {error   && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row-2">
            <div className="form-group">
              <label>Book Title *</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Author *</label>
              <input type="text" name="author" value={formData.author} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Genre</label>
              <select name="genre" value={formData.genre} onChange={handleChange}>
                {GENRES.map(g => (
                  <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Published Year *</label>
              <input type="number" name="published_year" value={formData.published_year}
                onChange={handleChange} min="1000" max={new Date().getFullYear()} />
            </div>
          </div>

          <div className="form-group">
            <label>ISBN *</label>
            <input type="text" name="isbn" value={formData.isbn} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description}
              onChange={handleChange} rows={4} />
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input type="checkbox" name="is_available" checked={formData.is_available} onChange={handleChange} />
              <span>Book is Available</span>
            </label>
          </div>

          <div className="form-actions">
            <Link to="/books" className="btn btn-outline">Cancel</Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : '💾 Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBook;
