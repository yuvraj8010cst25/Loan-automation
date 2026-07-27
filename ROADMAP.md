# Loan DSA Platform — Future Product Roadmap 🚀

This document outlines upcoming feature extensions and third-party integrations planned for future releases.

---

## Phase 3+ Advanced Features

### 1. AI WhatsApp Borrower Assistant (LLM Integration)
- Connect Claude (Anthropic API) behind WhatsApp webhook handlers.
- Auto-answer common borrower FAQs (required documents, sanction timeline, interest rates).
- Sentiment detection: Automatically trigger high-priority DSA reminder when borrower expresses urgency or frustration.

### 2. Multi-Language Template Customization
- Hindi & regional language variants for automated message templates.
- Dynamic selection based on `preferred_language` on borrower profile.

---

## Out-of-Scope / Future Third-Party Integrations

> [!NOTE]
> The following integrations require external regulatory approvals, banking partnerships, and formal enterprise licensing. Clean architecture extension stubs are provided in `/services`.

1. **Lender / Bank Direct API Integrations**: Automated loan application submission to ICICI, HDFC, Axis Bank loan portals.
2. **CIBIL / Experian Credit Score Pulls**: Soft credit checks and score pulling directly within the lead intake screen.
3. **e-KYC & DigiLocker Document Verification**: Aadhaar OTP verification and official document fetch from DigiLocker.
4. **e-Sign & Digital Agreement Signature**: Integration with eSign / Leegality for loan agreement execution.
5. **Call Center Telephony**: Twilio Voice / Exotel click-to-call integration with voice call recording and transcription.
