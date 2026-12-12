document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // 1. DOM INTERACTION: Accessible Mobile Nav Toggle
  // =========================================================
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#primary-nav");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;

      navToggle.setAttribute("aria-expanded", String(nextState));
      navMenu.classList.toggle("is-open", nextState);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // =========================================================
  // 2. FORM VALIDATION: Contact Form (for about.html)
  // =========================================================
  const form = document.querySelector("#contact-form");
  const nameInput = document.querySelector("#full-name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");
  const formStatus = document.querySelector("#form-status");

  const errorIdMap = {
    "full-name": "name-error",
    email: "email-error",
    message: "message-error"
  };

  function getErrorElement(input) {
    const mappedId = errorIdMap[input.id] || `${input.id}-error`;
    return document.querySelector(`#${mappedId}`);
  }

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      errorEl.textContent = "";
      errorEl.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  }

  function validateField(input) {
    const value = input.value.trim();
    const errorEl = getErrorElement(input);

    if (input.id === "full-name") {
      if (!value) {
        setFieldError(input, errorEl, "Please enter your full name.");
        return false;
      }
      setFieldError(input, errorEl, "");
      return true;
    }

    if (input.id === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        setFieldError(input, errorEl, "Please enter your email address.");
        return false;
      }
      if (!emailPattern.test(value)) {
        setFieldError(input, errorEl, "Please enter a valid email address.");
        return false;
      }
      setFieldError(input, errorEl, "");
      return true;
    }

    if (input.id === "message") {
      if (!value) {
        setFieldError(input, errorEl, "Please enter a message.");
        return false;
      }
      setFieldError(input, errorEl, "");
      return true;
    }

    return true;
  }

  [nameInput, emailInput, messageInput].forEach((input) => {
    if (!input) return;
    input.addEventListener("input", () => {
      validateField(input);
      if (formStatus) formStatus.textContent = "";
    });
    input.addEventListener("blur", () => {
      validateField(input);
    });
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const fields = [nameInput, emailInput, messageInput].filter(Boolean);
      const isValid = fields.map((field) => validateField(field)).every(Boolean);

      if (!isValid) {
        if (formStatus) {
          formStatus.textContent = "Please complete all required fields before submitting.";
        }
        const firstInvalid = fields.find((field) => field.getAttribute("aria-invalid") === "true");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (formStatus) {
        formStatus.textContent = "Thank you! Your message is valid and ready to send.";
      }
      form.reset();
      fields.forEach((field) => {
        setFieldError(field, getErrorElement(field), "");
      });
    });
  }

  // =========================================================
  // 3. BONUS API FETCH: GitHub Profile Card with Error Handling
  // =========================================================
  const githubContainer = document.querySelector("#github-profile");
  const GITHUB_USERNAME = "ahaligahprincess-dev";

  async function loadGitHubProfile(username) {
    if (!githubContainer) return;

    try {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
      if (!response.ok) {
        throw new Error(`GitHub API returned ${response.status}`);
      }

      const data = await response.json();
      githubContainer.textContent = "";

      const wrapper = document.createElement("div");
      wrapper.className = "github-card";

      const avatar = document.createElement("img");
      avatar.src = data.avatar_url;
      avatar.alt = `${data.login}'s GitHub avatar`;
      avatar.width = 64;
      avatar.height = 64;

      const details = document.createElement("div");

      const nameEl = document.createElement("h3");
      nameEl.textContent = data.name || data.login;

      const bioEl = document.createElement("p");
      bioEl.textContent = data.bio || "IT student and web developer.";

      const metaEl = document.createElement("p");
      metaEl.textContent = `Public Repositories: ${data.public_repos} · Followers: ${data.followers}`;

      const linkEl = document.createElement("a");
      linkEl.href = data.html_url;
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
      linkEl.textContent = `Visit @${data.login} on GitHub`;

      details.append(nameEl, bioEl, metaEl, linkEl);
      wrapper.append(avatar, details);
      githubContainer.appendChild(wrapper);
    } catch (error) {
      githubContainer.textContent = "";
      const err = document.createElement("p");
      err.className = "error-message";
      err.setAttribute("role", "alert");
      err.textContent = "Could not load live GitHub profile data right now.";
      githubContainer.appendChild(err);
      console.error("GitHub fetch error:", error);
    }
  }

  loadGitHubProfile(GITHUB_USERNAME);
});