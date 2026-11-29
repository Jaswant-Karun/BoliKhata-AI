# BoliKhata AI — Known Limitations

1. **Browser Speech Recognition:** Relies on `window.SpeechRecognition` / `window.webkitSpeechRecognition` (supported in Chrome/Edge; unavailable in Firefox/some WebViews). Recognition accuracy depends on microphone quality, background noise, and internet connectivity. A typed command fallback is always provided.
2. **Regional Language Coverage:** `en-IN` and Tamil/Tanglish (`ta-IN`) NLU patterns are prioritized and tested. Hindi, Telugu, Kannada, and Malayalam are selectable in the UI, but browser speech pack availability varies by device/OS.
3. **External Messaging:** Reminder drafts and status tracking are stored in MongoDB; automatic WhatsApp/SMS/push delivery is not enabled without configured provider credentials.
4. **Offline Mode:** A PWA offline fallback page is included, but full offline transaction queueing and background sync are not enabled.
5. **Cloud Deployment:** Vercel, Render, and MongoDB Atlas configurations are prepared and documented; live cloud verification requires provisioning those external services.
