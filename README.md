# CRM-Min-Plus-Automations
Adds:
- Stage-change automation (creates a Note; optional email)
- Lead detail page with **Calendly** button
- CSV export for **leads** and **contacts**

## New ENV
CALENDLY_URL=https://calendly.com/your-handle
EMAIL_SERVER=... (SMTP URL)
EMAIL_FROM="Blanco CRM <no-reply@yourdomain.com>"

## Stage change endpoint
PATCH /api/leads/[id]/stage  body: { stage: "DOCS" }
