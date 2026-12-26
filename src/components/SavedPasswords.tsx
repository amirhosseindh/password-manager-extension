"use client";

import { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import CssBaseline from "@mui/material/CssBaseline";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LockRounded from "@mui/icons-material/LockRounded";

import {
  Credential,
  deleteCredential,
  getAllCredentials,
} from "../lib/db";

const iconStyle = { color: "#94a3b8", "&:hover": { color: "#24b879" } };

function SavedPasswords() {
  const [items, setItems] = useState<Credential[]>([]);
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState<number[]>([]); // ids with visible password
  const [copied, setCopied] = useState(""); // "<id>-user" or "<id>-pass"

  // Load on start and every time the tab gets focus again
  useEffect(() => {
    const load = () => getAllCredentials().then(setItems);
    load();
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, []);

  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 1500);
  };

  const remove = async (item: Credential) => {
    if (!confirm(`Delete the saved login for ${item.site}?`)) return;
    await deleteCredential(item.id!);
    setItems((prev) => prev.filter((c) => c.id !== item.id));
  };

  const toggleShow = (id: number) =>
    setShown((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  // Group by site name
  const filtered = items.filter(
    (c) =>
      c.site.toLowerCase().includes(query.toLowerCase()) ||
      c.username.toLowerCase().includes(query.toLowerCase()),
  );
  const groups = new Map<string, Credential[]>();
  [...filtered]
    .sort((a, b) => a.site.localeCompare(b.site) || b.updatedAt - a.updatedAt)
    .forEach((c) => groups.set(c.site, [...(groups.get(c.site) ?? []), c]));

  const copyButton = (title: string, text: string, key: string) => (
    <IconButton
      title={title}
      onClick={() => copy(text, key)}
      sx={copied === key ? { color: "#24b879" } : iconStyle}
    >
      {copied === key ? <CheckIcon /> : <ContentCopyOutlinedIcon />}
    </IconButton>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        boxSizing: "border-box",
        padding: "32px 16px",
        background: "linear-gradient(135deg, #171e28, #252f3d)",
        color: "#e8edf5",
        fontFamily: "'Inter', Arial, sans-serif",
      }}
    >
      <CssBaseline />

      <Box sx={{ maxWidth: 720, margin: "0 auto" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: "13px" }}>
          <LockRounded sx={{ fontSize: 27, color: "#24b879" }} />
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 800 }}>
            Saved <span style={{ color: "#24b879" }}>Passwords</span>
          </h1>
        </Box>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by site or username"
          style={{
            width: "100%",
            boxSizing: "border-box",
            margin: "20px 0",
            padding: "14px 18px",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.08)",
            background: "#1d2732",
            color: "#e8edf5",
            fontSize: 14,
            outline: "none",
          }}
        />

        {groups.size === 0 && (
          <Box sx={{ color: "#94a3b8", textAlign: "center", padding: "40px 0" }}>
            {items.length === 0
              ? "No saved passwords yet."
              : "Nothing matches your search."}
          </Box>
        )}

        {[...groups.entries()].map(([site, logins]) => (
          <Box
            key={site}
            sx={{
              marginBottom: "16px",
              padding: "18px 22px",
              borderRadius: "22px",
              background: "linear-gradient(145deg, #263440, #202c38)",
              border: "1px solid rgba(255,255,255,0.04)",
              boxShadow: "8px 8px 18px #151d26, -8px -8px 18px #303e4c",
            }}
          >
            <Box sx={{ fontWeight: 800, fontSize: 16, color: "#f1f5f9" }}>
              {site}
            </Box>

            {logins.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  marginTop: "12px",
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <Box sx={{ flex: 1, minWidth: 0, fontSize: 14 }}>
                  <Box sx={{ overflowWrap: "anywhere" }}>
                    {item.username || "(no username)"}
                  </Box>
                  <Box
                    sx={{
                      color: "#80e6a5",
                      fontWeight: 800,
                      marginTop: "4px",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {shown.includes(item.id!) ? item.password : "••••••••••"}
                  </Box>
                </Box>

                {item.username &&
                  copyButton("Copy username", item.username, `${item.id}-user`)}
                {copyButton("Copy password", item.password, `${item.id}-pass`)}
                <IconButton
                  title="Show / hide password"
                  onClick={() => toggleShow(item.id!)}
                  sx={iconStyle}
                >
                  {shown.includes(item.id!) ? (
                    <VisibilityOffIcon />
                  ) : (
                    <VisibilityIcon />
                  )}
                </IconButton>
                <IconButton
                  title="Delete"
                  onClick={() => remove(item)}
                  sx={{ color: "#ff5c5c" }}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default SavedPasswords;
