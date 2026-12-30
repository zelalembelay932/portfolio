# Hostinger SMTP Setup

Use an existing Hostinger mailbox. The mailbox password is required; the hPanel password is not the SMTP password.
The backend uses Nodemailer 11.4.1 and retains the standard Hostinger SMTP transport with TLS on port 465.

```text
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=the-existing-mailbox@zelalem.tech
SMTP_PASS=the-mailbox-password
SMTP_FROM=the-existing-mailbox@zelalem.tech
CONTACT_TO_EMAIL=zelalembelay932@gmail.com
SMTP_VERIFY_ON_STARTUP=false
```

Port 587 with `SMTP_SECURE=false` is supported when needed. Set `SMTP_VERIFY_ON_STARTUP=true` temporarily to verify credentials during startup.

Test contact and appointment submissions and inspect the destination inbox and spam folder. Nodemailer success means SMTP accepted the message; it does not prove final inbox delivery.

Do not assume `appointments@zelalem.tech` exists. Keep existing MX, SPF, and DKIM records unchanged.
