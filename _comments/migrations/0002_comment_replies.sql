ALTER TABLE comments ADD COLUMN parent_id INTEGER REFERENCES comments(id);
CREATE INDEX comments_by_parent ON comments (thread, parent_id, id);
