"use client";

import { useState, type Dispatch, type SetStateAction } from "react";

import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import CheckIcon from "@mui/icons-material/Check";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Slider from "@mui/material/Slider";
import IconButton from "@mui/material/IconButton";

import {
  TextFormatRounded,
  TextFieldsRounded,
  TagRounded,
  EmojiObjectsRounded,
  KeyRounded,
  ShieldRounded,
  ShieldMoonRounded,
  VerifiedUserRounded,
  LightModeRounded,
  DarkModeRounded,
  LockRounded,
  VpnKeyRounded,
} from "@mui/icons-material";

import type { PassRules } from "./PasswordGenerator";

import {
  PasswordGenerator,
  PasswordStrength,
  CopyPassword,
} from "./PasswordGenerator";

interface AppContentProps {
  darkMode: boolean;
  setDarkMode: Dispatch<SetStateAction<boolean>>;
}

function AppContent({ darkMode, setDarkMode }: AppContentProps) {
  const [rules, setRules] = useState<PassRules>({
    length: 10,
    uppercase: true,
    lowercase: true,
    number: true,
    symbol: false,
  });

  // Only true inside the Chrome extension (not on the Next.js website)
  const inExtension =
    typeof chrome !== "undefined" && Boolean(chrome.runtime?.id);

  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const theme = {
    background: darkMode
      ? "linear-gradient(145deg, #26323e, #1d2732)"
      : "linear-gradient(145deg, #e8eef6, #dce5f0)",

    surface: darkMode ? "#1d2732" : "#dfe8f3",

    text: darkMode ? "#e8edf5" : "#263449",

    heading: darkMode ? "#f1f5f9" : "#1c2c43",

    secondary: darkMode ? "#94a3b8" : "#64748b",

    shadow: darkMode
      ? "8px 8px 18px #151d26, -8px -8px 18px #303e4c"
      : "8px 8px 18px #c3cfdd, -8px -8px 18px #ffffff",

    mainShadow: darkMode
      ? "18px 18px 36px #151b23, -18px -18px 36px #303d4b"
      : "14px 14px 32px #c2cedd, -14px -14px 32px #ffffff",

    insetShadow: darkMode
      ? "inset 6px 6px 12px #151d26, inset -6px -6px 12px #303c49"
      : "inset 5px 5px 12px #cbd6e3, inset -5px -5px 12px #f4f8ff",

    card: darkMode
      ? "linear-gradient(145deg, #263440, #202c38)"
      : "linear-gradient(145deg, #e9f0f8, #dce6f2)",

    activeCard: darkMode
      ? "linear-gradient(145deg, #293b36, #222e2b)"
      : "linear-gradient(145deg, #d4f3e3, #e5f7ee)",

    border: darkMode
      ? "1px solid rgba(255,255,255,0.04)"
      : "1px solid rgba(117,145,180,0.28)",
  };

  const updateRule = (key: keyof PassRules, value: boolean | number) => {
    if (typeof value === "boolean") {
      const activeRules = [
        rules.uppercase,
        rules.lowercase,
        rules.number,
        rules.symbol,
      ].filter(Boolean).length;

      if (!value && activeRules === 1) return;
    }

    setRules({ ...rules, [key]: value });
    setCopied(false);
  };

  const generate = () => {
    try {
      setPassword(PasswordGenerator(rules));
      setCopied(false);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Something went wrong");
    }
  };

  const copy = async () => {
    if (!password) return;

    try {
      await CopyPassword(password);
      setCopied(true);
    } catch {
      alert("Unable to copy password");
    }
  };

  const strength = PasswordStrength(rules);

  const strengthIcons = {
    Weak: ShieldRounded,
    Medium: ShieldMoonRounded,
    Strong: VerifiedUserRounded,
  };

  const StrengthIcon =
    strengthIcons[strength.label as keyof typeof strengthIcons] ||
    ShieldRounded;

  const options = [
    {
      key: "uppercase",
      label: "Uppercase",
      icon: TextFormatRounded,
    },
    {
      key: "lowercase",
      label: "Lowercase",
      icon: TextFieldsRounded,
    },
    {
      key: "number",
      label: "Numbers",
      icon: TagRounded,
    },
    {
      key: "symbol",
      label: "Symbols",
      icon: EmojiObjectsRounded,
    },
  ] as const;

  return (
    <Box
      sx={{
        width: "560px",
        background: theme.background,
        padding: { xs: "24px 18px", sm: "32px" },
        color: theme.text,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "27px",
        borderRadius: "28px",
        boxShadow: theme.mainShadow,
        fontFamily: "'Inter', Arial, sans-serif",
        boxSizing: "border-box",
        border: theme.border,
        transition: "all 0.4s ease",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "13px",
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              flexShrink: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "14px",
              color: "#24b879",
            }}
          >
            <LockRounded sx={{ fontSize: 27 }} />
          </Box>

          <h1
            style={{
              fontSize: "clamp(18px, 4vw, 25px)",
              letterSpacing: "-0.8px",
              fontWeight: 800,
              color: theme.heading,
              margin: 0,
            }}
          >
            Password <span style={{ color: "#24b879" }}>Generator</span>
          </h1>
        </Box>

        <Box sx={{ display: "flex", gap: "12px", flexShrink: 0 }}>
          {inExtension && (
            <IconButton
              onClick={() => chrome.runtime.openOptionsPage()}
              aria-label="Saved passwords"
              title="Saved passwords"
              sx={{
                width: 48,
                height: 48,
                flexShrink: 0,
                color: "#24b879",
                boxShadow: theme.shadow,
                transition: "all 0.3s ease",
              }}
            >
              <VpnKeyRounded />
            </IconButton>
          )}

          <IconButton
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            sx={{
              width: 48,
              height: 48,
              flexShrink: 0,
              color: darkMode ? "#ffd166" : "#e6a322",
              boxShadow: theme.shadow,
              transition: "all 0.3s ease",
            }}
          >
            {darkMode ? <LightModeRounded /> : <DarkModeRounded />}
          </IconButton>
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          minHeight: "50px",
          boxSizing: "border-box",
          background: theme.surface,
          padding: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderRadius: "20px",
          boxShadow: theme.insetShadow,
          color: darkMode ? "#80e6a5" : "#087b4b",
          fontSize: "15px",
          fontWeight: 800,
          overflowWrap: "anywhere",
          gap: 2,
          border: theme.border,
          transition: "all 0.35s ease",
        }}
      >
        <span>{password || "Click Generate"}</span>

        {copied ? (
          <CheckIcon
            sx={{
              color: "#24b879",
              fontSize: 26,
              flexShrink: 0,
            }}
          />
        ) : (
          <ContentCopyOutlinedIcon
            onClick={copy}
            sx={{
              cursor: password ? "pointer" : "default",
              flexShrink: 0,
              fontSize: 25,
              color: theme.secondary,
              transition: "all 0.25s ease",

              "&:hover": {
                color: "#24b879",
                transform: "scale(1.12)",
              },
            }}
          />
        )}
      </Box>

      <Box
        sx={{
          width: "100%",
          boxSizing: "border-box",
          background: theme.background,
          color: theme.text,
          boxShadow: theme.shadow,
          borderRadius: "22px",
          padding: { xs: "22px 16px", sm: "26px 24px" },
          border: theme.border,
          transition: "all 0.35s ease",
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p
              style={{
                fontSize: "15px",
                fontWeight: 800,
                color: theme.text,
                letterSpacing: "0.3px",
                margin: 0,
              }}
            >
              Character Length
            </p>

            <p
              style={{
                fontSize: "30px",
                color: "#24b879",
                fontWeight: 900,
                textShadow: "0 0 15px rgba(84,217,149,0.2)",
                margin: 0,
              }}
            >
              {rules.length}
            </p>
          </Box>

          <Slider
            size="small"
            min={4}
            max={20}
            value={rules.length}
            onChange={(_, value) => updateRule("length", value as number)}
            sx={{
              color: "#24c98b",
              margin: "8px 0 0",
              padding: "12px 0",

              "& .MuiSlider-rail": {
                background: darkMode ? "#131c26" : "#aabbd0",
                opacity: 1,
                height: 8,
                borderRadius: 10,
                boxShadow: darkMode
                  ? "inset 2px 2px 5px #101419"
                  : "inset 2px 2px 5px #91a3b8",
              },

              "& .MuiSlider-track": {
                border: "none",
                height: 8,
                background: "linear-gradient(90deg, #35c987, #8df0b2)",
              },

              "& .MuiSlider-thumb": {
                width: 21,
                height: 21,
                background: darkMode ? "#253441" : "#edf3fa",
                boxShadow: theme.shadow,
                border: "3px solid #54d995",
                transition: "all 0.2s ease",

                "&:hover": {
                  boxShadow:
                    "0 0 0 8px rgba(84,217,149,0.12), 0 0 15px rgba(84,217,149,0.4)",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ marginTop: "15px" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "13px",
            }}
          >
            {options.map((option) => {
              const active = rules[option.key];
              const Icon = option.icon;

              return (
                <Box
                  key={option.key}
                  component="button"
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateRule(option.key, !active)}
                  sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "9px",
                    padding: "10px",
                    minWidth: 0,
                    textAlign: "left",
                    borderRadius: "17px",
                    cursor: "pointer",
                    background: active ? theme.activeCard : theme.card,
                    border: active
                      ? "1px solid rgba(84,217,149,0.4)"
                      : theme.border,
                    boxShadow: theme.shadow,
                    transition: "all 0.25s ease",
                    fontFamily: "inherit",

                    "&:hover": {
                      transform: "translateY(-3px)",
                      borderColor: "rgba(84,217,149,0.55)",
                    },

                    "&:focus-visible": {
                      outline: "2px solid #54d995",
                      outlineOffset: "3px",
                    },
                  }}
                >
                  
                  <Icon sx={{ color: "#24b879", fontSize: 25 }} />

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px",
                      width: "100%",
                      minWidth: 0,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        fontSize: "10px",
                        color: theme.heading,
                        lineHeight: 1.4,
                      }}
                    >
                      {option.label}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box
          sx={{
            width: "100%",
            boxSizing: "border-box",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: darkMode
              ? `${strength.color}18`
              : `${strength.color}35`,
            padding: "5px 18px",
            margin: "27px 0",
            borderRadius: "18px",
            boxShadow: theme.shadow,
            border: `1px solid ${strength.color}35`,
            transition: "all 0.35s ease",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "42px",
              height: "42px",
              borderRadius: "12px",
              color: strength.color,
            }}
          >
            <StrengthIcon sx={{ fontSize: 26 }} />
          </Box>

          <Box
            component="span"
            sx={{
              color: strength.color,
              fontWeight: 900,
              fontSize: "15px",
              padding: "9px 16px",
              textShadow: darkMode ? `0 0 12px ${strength.color}25` : "none",
            }}
          >
            {strength.label}
          </Box>
        </Box>

        <Button
          variant="contained"
          onClick={generate}
          startIcon={<KeyRounded />}
          sx={{
            width: "100%",
            padding: "15px 20px",
            borderRadius: "16px",
            background: "linear-gradient(110deg, #9af0b5, #35d68c)",
            color: "#123c2b",
            fontWeight: 900,
            fontSize: "14px",
            letterSpacing: "1px",
            boxShadow: "0 6px 18px rgba(80,217,149,0.25)",
            border: "1px solid rgba(154,240,181,0.6)",
            transition: "all 0.3s ease",

            "& .MuiButton-startIcon": {
              marginRight: "10px",

              "& svg": {
                fontSize: 23,
              },
            },

            "&:hover": {
              background: "linear-gradient(110deg, #b0f8c5, #70e8a7)",
              boxShadow: "0 8px 25px rgba(80,217,149,0.4)",
              transform: "translateY(-3px)",
            },

            "&:active": {
              transform: "scale(0.98)",
            },
          }}
        >
          GENERATE PASSWORD
        </Button>
      </Box>
    </Box>
  );
}

export default AppContent;
