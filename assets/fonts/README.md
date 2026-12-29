# Poppins

Installed 28 December 2026 so the PowerPoint deck matches the HTML original's typography.

- **Source:** `https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/` — the Google Fonts repository, first-party.
- **Licence:** SIL Open Font License 1.1. Free to use, embed and redistribute, commercial use included.
- **Weights installed:** Light, Regular, Medium, SemiBold, Bold.
- **Installed per-user** to `%LOCALAPPDATA%\Microsoft\Windows\Fonts` with `HKCU\...\CurrentVersion\Fonts` entries. No admin rights were needed and nothing machine-wide was changed.

**Verified by rendering**, not by assumption: .NET's `InstalledFontCollection` does *not* list per-user fonts, so it reports Poppins as absent. PowerPoint renders it correctly regardless. Test by exporting a slide to PNG and looking at it.

**Caveat for the team:** anyone opening `gotong-sequoia.pptx` on a machine without Poppins will see a fallback face. Copies of the TTFs are kept here so they can install them, or embed the font in the .pptx before sending it outside the team.
