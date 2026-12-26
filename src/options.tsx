import { useEffect } from "react";

import SavedPasswords from "./components/SavedPasswords";

export default function Options() {
  // Tab title (Plasmo's default is "undefined")
  useEffect(() => {
    document.title = "Saved Passwords";
  }, []);

  return <SavedPasswords />;
}
