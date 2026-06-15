.search-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  align-items: center;
}

.search-input {
  flex: 1;
  min-width: 220px;
  padding: 10px 14px;
  border: 2px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  font-family: var(--font);
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus { border-color: var(--primary); }

.genre-filter {
  padding: 10px 14px;
  border: 2px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  font-family: var(--font);
  outline: none;
  cursor: pointer;
  background: white;
  transition: border-color 0.2s;
  text-transform: capitalize;
}

.genre-filter:focus { border-color: var(--primary); }

/* Books Grid */
.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

.book-card {
  background: white;
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: transform 0.2s, box-shadow 0.2s;
  border-top: 3px solid var(--primary);
}

.book-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.book-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.book-genre-badge {
  background: var(--primary-light);
  color: var(--primary);
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.book-icon-large {
  font-size: 40px;
  text-align: center;
  margin: 8px 0;
}

.book-card-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  line-height: 1.4;
}

.book-card-author {
  font-size: 14px;
  color: var(--primary);
  font-weight: 500;
}

.book-card-year,
.book-card-isbn {
  font-size: 13px;
  color: var(--text-muted);
}

.book-card-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.5;
  margin-top: 4px;
  border-top: 1px solid var(--border);
  padding-top: 8px;
}

.book-card-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.book-card-actions .btn {
  flex: 1;
  justify-content: center;
}

.book-added-by {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 4px;
  text-align: right;
}

@media (max-width: 600px) {
  .books-grid { grid-template-columns: 1fr; }
}
