import type { PlasmoCSConfig } from "plasmo";

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
};

interface SavedLogin {
  id: number;
  username: string;
  password: string;
}

interface Pending {
  site: string;
  username: string;
  password: string;
  status: "new" | "update";
}

const site = location.hostname.replace(/^www\./, "");

/* ---------- helpers ---------- */

function send<T>(message: object): Promise<T | undefined> {
  return new Promise((resolve) => {
    try {
      chrome.runtime.sendMessage(message, (response) => {
        void chrome.runtime.lastError;
        resolve(response);
      });
    } catch {
      resolve(undefined); // extension was reloaded
    }
  });
}

const isVisible = (el: HTMLElement) => el.getClientRects().length > 0;

const TEXT_TYPES = ["text", "email", "tel"];

// Finds the password field (and the username field before it) of the form
// that contains `start`.
function findFields(start: Element) {
  let node: Element | null = start;

  for (let i = 0; node && i < 8; i++, node = node.parentElement) {
    const pass = Array.from(
      node.querySelectorAll<HTMLInputElement>('input[type="password"]'),
    ).find(isVisible);

    if (!pass) continue;

    const user =
      Array.from(node.querySelectorAll<HTMLInputElement>("input"))
        .filter(
          (input) =>
            TEXT_TYPES.includes(input.type) &&
            isVisible(input) &&
            input.getAttribute("role") !== "searchbox" &&
            pass.compareDocumentPosition(input) &
              Node.DOCUMENT_POSITION_PRECEDING,
        )
        .pop() ?? null;

    return { user, pass };
  }

  return null;
}

// Works with React/Vue inputs too
function setValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

/* ---------- shadow DOM UI (so the website's CSS can't break it) ---------- */

const CSS = `
  *{box-sizing:border-box;font-family:system-ui,Arial,sans-serif}
  .box{background:#1d2732;color:#e8edf5;border:1px solid #35c987;border-radius:12px;
       box-shadow:0 8px 24px rgba(0,0,0,.45);font-size:13px}
  .toast{position:fixed;top:16px;right:16px;width:300px;padding:14px;z-index:2147483647}
  .title{font-weight:700;margin-bottom:6px}
  .info{color:#94a3b8;margin-bottom:10px;word-break:break-all;line-height:1.5}
  .row{display:flex;gap:8px}
  button{flex:1;padding:8px;border-radius:8px;border:0;cursor:pointer;font-weight:700;font-size:13px}
  .yes{background:linear-gradient(110deg,#9af0b5,#35d68c);color:#123c2b}
  .no{background:#2b3948;color:#e8edf5}
  .menu{position:fixed;z-index:2147483647;overflow:hidden}
  .item{padding:9px 12px;cursor:pointer}
  .item:hover{background:#26323e}
  .item small{display:block;color:#94a3b8;margin-top:2px}
  .keybtn{position:fixed;z-index:2147483647;width:36px;height:36px;border-radius:10px;
          display:flex;align-items:center;justify-content:center;cursor:pointer;
          background:#1d2732;border:1px solid #35c987;box-shadow:0 2px 8px rgba(0,0,0,.35);
          font-size:19px;line-height:1;padding:0}
  .keybtn:hover{background:#26323e}
  .keybtn:active{background:#2f9e6e}
`;

function mount(): { host: HTMLElement; root: ShadowRoot } {
  const host = document.createElement("div");
  host.style.cssText = "all:initial";
  const root = host.attachShadow({ mode: "closed" });
  const style = document.createElement("style");
  style.textContent = CSS;
  root.append(style);
  document.documentElement.append(host);
  return { host, root };
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text = "",
) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

/* ---------- 1) save prompt ---------- */

let toast: HTMLElement | null = null;

function showSavePrompt(p: Pending) {
  toast?.remove();
  const { host, root } = mount();
  toast = host;

  const kind = p.username.includes("@") ? "email" : "username";
  const title =
    p.status === "update"
      ? `Update the saved password for ${p.site}?`
      : p.username
        ? `Save ${kind} and password for ${p.site}?`
        : `Save password for ${p.site}?`;

  const box = el("div", "box toast");
  box.append(el("div", "title", title));
  if (p.username) box.append(el("div", "info", p.username));

  const row = el("div", "row");
  const yes = el("button", "yes", p.status === "update" ? "Update" : "Save");
  const no = el("button", "no", "Not now");
  row.append(yes, no);
  box.append(row);
  root.append(box);

  const close = () => {
    host.remove();
    toast = null;
  };

  no.onclick = close;
  yes.onclick = async () => {
    await send({
      type: "save",
      data: { site: p.site, username: p.username, password: p.password },
    });
    close();
  };
}

async function checkPending() {
  const pending = await send<Pending | null>({ type: "getPending" });
  if (pending) showSavePrompt(pending);
}

let timer: number | undefined;

function onSubmit(from: Element) {
  const fields = findFields(from);
  if (!fields || !fields.pass.value) return;

  send({
    type: "setPending",
    data: {
      site,
      username: fields.user?.value ?? "",
      password: fields.pass.value,
    },
  });

  // If the page navigates away, the next page shows the prompt (see below).
  // If it stays (single page app), show it from here.
  clearTimeout(timer);
  timer = window.setTimeout(checkPending, 1500);
}

document.addEventListener("submit", (e) => onSubmit(e.target as Element), true);

document.addEventListener(
  "click",
  (e) => {
    const button = (e.target as Element).closest?.(
      'button, input[type="submit"]',
    ) as HTMLButtonElement | HTMLInputElement | null;
    if (button && button.type === "submit") onSubmit(button);
  },
  true,
);

document.addEventListener(
  "keydown",
  (e) => {
    const target = e.target as Element;
    if (e.key === "Enter" && target instanceof HTMLInputElement) {
      onSubmit(target);
    }
  },
  true,
);

checkPending(); // after a page load: was a login just submitted?

/* ---------- 2) + 3) suggestions and generator ---------- */

let menu: HTMLElement | null = null;
// The 🔑 button is PERMANENT: one per visible password field, always
// shown (even without focus) and only repositioned on scroll/resize.
// It is intentionally NOT removed by closeMenu().
// NOTE: keep a direct reference to the button itself. The shadow root
// is "closed", so `host.shadowRoot` is null from the outside and the
// button cannot be looked up later — that made it stay behind (detached
// from the field) whenever the page scrolled.
const keyButtons = new Map<
  HTMLInputElement,
  { host: HTMLElement; btn: HTMLElement }
>();

function closeMenu() {
  menu?.remove();
  menu = null;
}

const KEY_SIZE = 36;

function positionKeyButton(input: HTMLInputElement, btn: HTMLElement) {
  const r = input.getBoundingClientRect();
  btn.style.left = `${r.right - KEY_SIZE - 6}px`;
  btn.style.top = `${r.top + (r.height - KEY_SIZE) / 2}px`;
}

function ensureKeyButton(input: HTMLInputElement) {
  if (keyButtons.has(input)) return;
  const { host, root } = mount();
  const btn = el("button", "keybtn", "🔑");
  btn.type = "button";
  btn.title = "Generate a strong password";
  btn.setAttribute("aria-label", "Generate a strong password");
  // mousedown + preventDefault keeps focus on the password input
  btn.onmousedown = (ev) => {
    ev.preventDefault();
    send({ type: "openGenerator" });
    closeMenu();
  };
  root.append(btn);
  keyButtons.set(input, { host, btn });
  positionKeyButton(input, btn);
}

function refreshKeyButtons() {
  keyButtons.forEach(({ host, btn }, input) => {
    if (!input.isConnected || !isVisible(input)) {
      host.remove();
      keyButtons.delete(input);
      return;
    }
    positionKeyButton(input, btn);
  });
}

function scanPasswordFields() {
  document
    .querySelectorAll<HTMLInputElement>('input[type="password"]')
    .forEach((input) => {
      if (isVisible(input)) ensureKeyButton(input);
    });
  refreshKeyButtons();
}

async function onFocus(e: FocusEvent) {
  const input = e.target;
  if (!(input instanceof HTMLInputElement)) return;

  const isPass = input.type === "password";
  if (!isPass && !TEXT_TYPES.includes(input.type)) return;

  const fields = findFields(input);
  if (!fields || (isPass ? fields.pass : fields.user) !== input) return;

  const logins = (await send<SavedLogin[]>({ type: "getBySite", site })) ?? [];
  if (!logins.length) return;

  closeMenu();
  const passRect = fields.pass.getBoundingClientRect();

  // Saved-login suggestions ONLY: dropdown anchored below the PASSWORD
  // field. The 🔑 button is permanent and is handled separately below.
  const { host, root } = mount();
  menu = host;

  const box = el("div", "box menu");
  const width = Math.max(passRect.width, 240);
  const left = Math.max(
    0,
    Math.min(passRect.left, window.innerWidth - width - 8),
  );
  box.style.left = `${left}px`;
  box.style.top = `${passRect.bottom + 4}px`;
  box.style.width = `${width}px`;

  // mousedown + preventDefault keeps the focus on the input
  logins.forEach((login) => {
    const item = el("div", "item", login.username || "(no username)");
    item.append(el("small", "", "••••••••"));
    item.onmousedown = (ev) => {
      ev.preventDefault();
      if (fields.user && login.username)
        setValue(fields.user, login.username);
      setValue(fields.pass, login.password);
      closeMenu();
    };
    box.append(item);
  });

  root.append(box);

  // If there is not enough room below the password field, show it above.
  const boxRect = box.getBoundingClientRect();
  if (boxRect.bottom > window.innerHeight - 8) {
    const top = passRect.top - boxRect.height - 4;
    if (top >= 8) box.style.top = `${top}px`;
  }
}

document.addEventListener(
  "focusout",
  () => {
    const current = menu;
    // only close the menu that belonged to the field being left
    setTimeout(() => {
      if (menu === current) closeMenu();
    }, 100);
  },
  true,
);
// Scroll/resize: close the temporary suggestions menu, but KEEP the
// permanent 🔑 buttons — just move them with their inputs so they stay
// glued to the password field. Capture phase catches scrolling inside
// nested containers too; rAF coalesces bursts of scroll events.
let refreshRaf = 0;
function scheduleRefreshKeyButtons() {
  if (refreshRaf) return;
  refreshRaf = requestAnimationFrame(() => {
    refreshRaf = 0;
    refreshKeyButtons();
  });
}
document.addEventListener(
  "scroll",
  () => {
    closeMenu();
    scheduleRefreshKeyButtons();
  },
  { capture: true, passive: true },
);
window.addEventListener("scroll", scheduleRefreshKeyButtons, {
  capture: true,
  passive: true,
});
window.addEventListener("resize", () => {
  closeMenu();
  scheduleRefreshKeyButtons();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

/* ---------- permanent 🔑 button: scan + watch for new fields ---------- */

scanPasswordFields(); // fields already on the page at load

// Pages that render the login form later (React/Vue/SPA) or toggle
// visibility: keep the 🔑 button attached to every password field.
new MutationObserver(() => scanPasswordFields()).observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["type", "style", "class"],
});
