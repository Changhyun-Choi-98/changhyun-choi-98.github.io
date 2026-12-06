(() => {
  const section = document.querySelector("[data-comments-api]");
  if (!section) return;
  const endpoint = new URL("/comments", section.dataset.commentsApi);
  endpoint.searchParams.set("thread", section.dataset.thread);
  const form = section.querySelector("form");
  const { identity, nickname, body } = form.elements;
  const submit = form.querySelector('[type="submit"]');
  const status = section.querySelector("[data-status]");
  const list = section.querySelector(".comment-list");
  const older = section.querySelector("[data-load]");
  const googleButton = form.querySelector("[data-google-button]");
  let before = null;
  let googleClientId;
  let googleReady;
  let credential;
  let requestId;

  function showComment(comment, prepend = false) {
    const id = "comment-" + comment.id;
    if (document.getElementById(id)) return;
    const item = document.createElement("li");
    item.id = id;
    const author = document.createElement("strong");
    author.textContent = comment.author;
    item.append(author);
    if (comment.verified) {
      const badge = document.createElement("small");
      badge.textContent = "Google verified";
      item.append(badge);
    }
    const date = new Date(comment.created * 1000);
    const time = document.createElement("time");
    time.dateTime = date.toISOString();
    time.textContent = date.toLocaleString();
    const message = document.createElement("p");
    message.textContent = comment.body;
    item.append(time, message);
    if (prepend) list.prepend(item);
    else list.append(item);
  }

  async function loadComments() {
    older.disabled = true;
    status.textContent = "Loading comments…";
    try {
      const url = new URL(endpoint);
      if (before) url.searchParams.set("before", before);
      const response = await fetch(url);
      if (!response.ok) throw new Error();
      const page = await response.json();
      for (const comment of page.comments) showComment(comment);
      before = page.before;
      googleClientId = page.googleClientId;
      form.querySelector("[data-google-choice]").hidden = !googleClientId;
      form.hidden = false;
      older.textContent = "Load older comments";
      older.hidden = !before;
      status.textContent = list.children.length ? "" : "No comments yet.";
    } catch {
      status.textContent = "Comments could not be loaded.";
      older.textContent = "Try again";
      older.hidden = false;
    } finally {
      older.disabled = false;
    }
  }

  function loadGoogle() {
    if (!googleReady) {
      googleReady = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://accounts.google.com/gsi/client";
        script.onload = resolve;
        script.onerror = () => {
          script.remove();
          reject(new Error());
        };
        document.head.append(script);
      }).then(() => {
        window.google.accounts.id.initialize({
          client_id: googleClientId,
          callback: (result) => {
            if (identity.value !== "google") return;
            credential = result.credential;
            submit.disabled = !credential;
            status.textContent = credential ? "Signed in with Google." : "Please sign in again.";
          },
        });
        window.google.accounts.id.renderButton(googleButton, { theme: "outline", size: "medium" });
      }).catch((error) => {
        googleReady = null;
        throw error;
      });
    }
    return googleReady;
  }

  function chooseIdentity() {
    const useName = identity.value === "nickname";
    const useGoogle = identity.value === "google";
    form.querySelector("[data-name-field]").hidden = !useName;
    nickname.required = useName;
    googleButton.hidden = !useGoogle;
    credential = null;
    submit.disabled = useGoogle;
    status.textContent = "";
    if (useName) nickname.focus();
    if (useGoogle) {
      loadGoogle().catch(() => {
        if (identity.value === "google") {
          status.textContent = "Google sign-in could not load. Select another option or try Google again.";
        }
      });
    }
  }

  form.addEventListener("input", () => { requestId = null; });
  form.addEventListener("change", (event) => {
    if (event.target.name === "identity") chooseIdentity();
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.inert || submit.disabled) return;
    form.inert = true;
    submit.disabled = true;
    status.textContent = "Posting…";
    try {
      requestId ??= crypto.randomUUID();
      const headers = { "Content-Type": "application/json" };
      if (identity.value === "google") headers.Authorization = "Bearer " + credential;
      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          requestId, identity: identity.value, name: nickname.value, body: body.value,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 401) credential = null;
        status.textContent = result.error || "The comment could not be posted.";
        return;
      }
      showComment(result, true);
      requestId = null;
      body.value = "";
      status.textContent = "Comment posted.";
    } catch {
      status.textContent = "Could not confirm that your comment was posted. Try again.";
    } finally {
      form.inert = false;
      submit.disabled = identity.value === "google" && !credential;
    }
  });
  older.addEventListener("click", loadComments);
  loadComments();
})();
