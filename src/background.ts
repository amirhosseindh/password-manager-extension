// Background service worker. It owns the IndexedDB access, because a content
// script would otherwise use the database of the website it runs on.

import { getCredentialsBySite, saveCredential } from "./lib/db";

interface Pending {
  site: string;
  username: string;
  password: string;
  time: number;
}

const PENDING_MAX_AGE = 60 * 1000; // ms

async function getPending(tabId: number) {
  const key = `pending_${tabId}`;
  const stored = await chrome.storage.session.get(key);
  const pending = stored[key] as Pending | undefined;

  // Read once only
  await chrome.storage.session.remove(key);

  if (!pending || Date.now() - pending.time > PENDING_MAX_AGE) return null;

  const saved = (await getCredentialsBySite(pending.site)).find(
    (c) => c.username === pending.username,
  );

  // Already saved with the same data: don't ask again
  if (saved && saved.password === pending.password) return null;

  return { ...pending, status: saved ? "update" : "new" };
}

async function openGenerator() {
  try {
    await chrome.action.openPopup();
  } catch {
    // Older Chrome versions: open the popup page in a small window
    await chrome.windows.create({
      url: chrome.runtime.getURL("popup.html"),
      type: "popup",
      width: 420,
      height: 660,
    });
  }
}

async function handle(
  message: { type: string; [key: string]: unknown },
  tabId?: number,
) {
  switch (message.type) {
    case "setPending":
      if (tabId === undefined) return;
      await chrome.storage.session.set({
        [`pending_${tabId}`]: { ...(message.data as object), time: Date.now() },
      });
      return;

    case "getPending":
      return tabId === undefined ? null : getPending(tabId);

    case "save":
      await saveCredential(
        message.data as { site: string; username: string; password: string },
      );
      return;

    case "getBySite":
      return getCredentialsBySite(message.site as string);

    case "openGenerator":
      await openGenerator();
      return;
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  handle(message, sender.tab?.id)
    .then(sendResponse)
    .catch(() => sendResponse(null));
  return true; // async response
});
