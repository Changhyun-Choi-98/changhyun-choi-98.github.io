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
  const turnstileBox = form.querySelector("[data-turnstile]");
  const replyContext = document.createElement("p");
  replyContext.className = "comment-reply-context";
  replyContext.hidden = true;
  replyContext.innerHTML = `<span id="comment-reply-context"></span>
    <button type="button" class="comment-action" data-cancel-reply>Cancel reply</button>`;
  body.closest("label").before(replyContext);
  const bodyLabel = form.querySelector("[data-body-label]");
  const template = document.createElement("template");
  template.innerHTML = `
    <li tabindex="-1">
      <strong data-author></strong><small data-verified hidden>Google verified</small><time></time>
      <p data-message></p>
      <button type="button" data-reply class="comment-action">Reply</button>
      <details hidden>
        <summary></summary>
        <ol class="comment-list" aria-label="Replies, newest first"></ol>
        <p role="status"></p>
        <button type="button" class="btn" hidden>Load older replies</button>
      </details>
    </li>`;
  let replyTarget = null;
  let googleClientId;
  let googleReady;
  let credential;
  let requestId;
  let turnstileSiteKey;
  let turnstileReady;
  let turnstileWidget;
  let turnstileToken;

  function selectTarget(target) {
    if (replyTarget?.id !== target?.id) requestId = null;
    replyTarget = target;
    replyContext.hidden = !target;
    replyContext.querySelector("span").textContent = target ? "Replying to " + target.author + " · “" + target.excerpt + "”" : "";
    if (bodyLabel) bodyLabel.textContent = target ? "Reply" : "Comment";
    submit.textContent = target ? "Post reply" : "Post comment";
    if (target) body.setAttribute("aria-describedby", "comment-reply-context");
    else body.removeAttribute("aria-describedby");
  }

  function showComment(comment, target, prepend = false) {
    const id = "comment-" + comment.id;
    const existing = document.getElementById(id);
    if (existing) return existing;
    const item = template.content.firstElementChild.cloneNode(true);
    item.id = id;
    item.querySelector("[data-author]").textContent = comment.author;
    const badge = item.querySelector("[data-verified]");
    badge.hidden = !comment.verified;
    if (comment.owner) {
      item.classList.add("comment-owner");
      badge.textContent = "Blog owner";
    }
    const date = new Date(comment.created * 1000);
    const time = item.querySelector("time");
    time.dateTime = date.toISOString();
    time.textContent = date.toLocaleString();
    item.querySelector("[data-message]").textContent = comment.body;

    const reply = item.querySelector("[data-reply]");
    const details = item.querySelector("details");
    const replies = details.querySelector("ol");
    const loadReplies = pagedComments(replies, details.querySelector("button"), details.querySelector("[role=status]"), comment.id);
    let replyCount = comment.replyCount || 0;
    function updateCount() {
      details.hidden = replyCount === 0;
      details.querySelector("summary").textContent = replyCount + (replyCount === 1 ? " reply" : " replies");
    }
    updateCount();
    details.addEventListener("toggle", () => { if (details.open) loadReplies(); });
    reply.setAttribute("aria-label", "Reply to " + comment.author);
    reply.addEventListener("click", () => {
      if (form.inert) return;
      selectTarget({
        id: comment.id, author: comment.author, button: reply,
        excerpt: comment.body.length > 90 ? comment.body.slice(0, 90) + "…" : comment.body,
        add(result) {
          if (!document.getElementById("comment-" + result.id)) replyCount++;
          updateCount();
          const added = showComment(result, replies, true);
          details.open = true;
          return added;
        },
      });
      status.textContent = "";
      body.focus();
    });
    if (prepend) target.prepend(item);
    else target.append(item);
    return item;
  }

  function pagedComments(target, button, feedback, parentId = null) {
    let before;
    async function load() {
      if (button.disabled || before === null) return;
      button.disabled = true;
      feedback.textContent = parentId ? "Loading replies…" : "Loading comments…";
      try {
        const url = new URL(endpoint);
        if (parentId) url.searchParams.set("parentId", parentId);
        if (before) url.searchParams.set("before", before);
        const response = await fetch(url);
        if (!response.ok) throw new Error();
        const page = await response.json();
        for (const comment of page.comments) showComment(comment, target);
        before = page.before;
        if (!parentId) {
          googleClientId = page.googleClientId;
          turnstileSiteKey = page.turnstileSiteKey;
          form.querySelector("[data-google-choice]").hidden = !googleClientId;
          form.hidden = false;
        }
        button.textContent = parentId ? "Load older replies" : "Load older comments";
        button.hidden = !before;
        feedback.textContent = !parentId && !target.children.length ? "No comments yet." : "";
      } catch {
        feedback.textContent = parentId ? "Replies could not be loaded." : "Comments could not be loaded.";
        button.textContent = "Try again";
        button.hidden = false;
      } finally {
        button.disabled = false;
      }
    }
    button.addEventListener("click", load);
    return () => { if (before === undefined) load(); };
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

  // Load Cloudflare's bot check only once a visitor starts using the form.
  function loadTurnstile() {
    if (turnstileSiteKey && !turnstileReady) {
      turnstileReady = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.onload = resolve;
        script.onerror = () => {
          script.remove();
          reject(new Error());
        };
        document.head.append(script);
      }).then(() => {
        turnstileBox.hidden = false;
        turnstileWidget = window.turnstile.render(turnstileBox, {
          sitekey: turnstileSiteKey,
          appearance: "interaction-only",
          callback: (token) => { turnstileToken = token; },
          "expired-callback": () => { turnstileToken = null; },
        });
      }).catch(() => {
        turnstileReady = null;
        status.textContent = "The bot check could not load. Reload the page to comment.";
      });
    }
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

  form.querySelector("[data-cancel-reply]").addEventListener("click", () => {
    const button = replyTarget.button;
    selectTarget(null);
    button.focus();
  });
  form.addEventListener("input", () => { requestId = null; });
  form.addEventListener("focusin", loadTurnstile);
  form.addEventListener("change", (event) => {
    if (event.target.name === "identity") chooseIdentity();
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.inert || submit.disabled) return;
    if (turnstileSiteKey && !turnstileToken) {
      loadTurnstile();
      status.textContent = "Wait for the bot check to finish, then post again.";
      return;
    }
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
          requestId, identity: identity.value, name: nickname.value, body: body.value, parentId: replyTarget?.id,
          turnstileToken,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 401) credential = null;
        status.textContent = result.error || "The comment could not be posted.";
        return;
      }
      const wasReply = Boolean(replyTarget);
      const posted = wasReply ? replyTarget.add(result) : showComment(result, list, true);
      selectTarget(null);
      requestId = null;
      body.value = "";
      status.textContent = wasReply ? "Reply posted." : "Comment posted.";
      if (wasReply) posted.focus();
    } catch {
      status.textContent = "Could not confirm that your comment was posted. Try again.";
    } finally {
      form.inert = false;
      submit.disabled = identity.value === "google" && !credential;
      // A Turnstile token works once, so every attempt gets a fresh check.
      if (turnstileWidget !== undefined) {
        turnstileToken = null;
        window.turnstile.reset(turnstileWidget);
      }
    }
  });
  const loadComments = pagedComments(list, older, status);
  loadComments();
})();
