CREATE TABLE comments (
  id INTEGER PRIMARY KEY,
  thread TEXT NOT NULL,
  request_id TEXT NOT NULL,
  author TEXT NOT NULL,
  verified INTEGER NOT NULL,
  body TEXT NOT NULL,
  created INTEGER NOT NULL DEFAULT (unixepoch()),
  post_title TEXT NOT NULL,
  post_path TEXT NOT NULL,
  mail_due INTEGER DEFAULT (unixepoch()),
  UNIQUE (thread, request_id)
);
CREATE INDEX comments_by_thread ON comments (thread, id);
CREATE INDEX comments_pending_mail ON comments (mail_due) WHERE mail_due IS NOT NULL;
