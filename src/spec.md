# Specification

## Summary
**Goal:** Create a responsive single-page calculator branded as “Mohit Singh Calculator” with a consistent theme, core calculator operations, and keyboard accessibility.

**Planned changes:**
- Build a single-page UI with a prominent header/title reading exactly “Mohit Singh Calculator” and an in-app logo near the header.
- Implement calculator input/display with digits (0–9), decimal point, +/−/×/÷ operations, equals, AC (clear), and backspace/delete.
- Add graceful handling for invalid input cases (prevent multiple decimals in one number) and division by zero (error state/message recoverable via AC).
- Add keyboard support (digits/operators, Enter for equals, Escape for clear, Backspace for delete) and accessible focusable controls with visible focus styling.
- Apply a cohesive, non-default visual theme and a well-aligned button grid that works on mobile and desktop.

**User-visible outcome:** Users can use the “Mohit Singh Calculator” on mobile or desktop to perform basic calculations via buttons or keyboard, see results in a clear display, recover from errors (e.g., divide by zero), and view the app’s branded logo near the title.
