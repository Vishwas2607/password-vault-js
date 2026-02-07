# 🔐 Password Vault

A password vault application built while learning JavaScript security basics such as encryption, form validation, and local storage handling.

## Tech Stack
- HTML
- CSS
- JavaScript
- CryptoJS

## Features
- Add and manage saved credentials
- Password encryption using CryptoJS
- Master key verification for sensitive actions
- Show / edit password only after master key validation
- Regex-based form validation
- Data persistence using localStorage
- Light / dark theme toggle (persisted)

## Key Concepts Practiced
- Client-side encryption concepts
- Handling sensitive UI actions using master key verification
- Event delegation using `event.target.closest`
- Regex-based input validation
- Modular JavaScript structure
- localStorage CRUD operations

## Purpose
🟡 Learning Project  
This project was built to understand how encryption and validation work in frontend applications.

## Security Note
⚠️ This is a **learning project**, not a production-ready password manager.
- Encryption key is client-side
- Data is stored in localStorage
- No real authentication or secure key management

## Known Limitations
- One function handles multiple responsibilities
- Repeated logic across files
- Client-side key handling is not secure for real-world use

## If Rebuilt Today
- Move encryption logic to backend
- Use proper authentication
- Improve separation of concerns
