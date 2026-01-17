# EmailJS Setup Guide

This form uses **EmailJS** to send assessment requests directly to your email. Follow these steps to get it working:

## Step 1: Create an EmailJS Account

1. Go to [emailjs.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email

## Step 2: Get Your Credentials

### Public Key
1. Go to Dashboard → Account → API Keys
2. Copy your **Public Key** (starts with `YOUR_PUBLIC_KEY`)

### Service ID
1. Go to Dashboard → Email Services
2. Add a new service (Gmail is recommended)
3. Connect your email `gacuslaw2022@gmail.com`
4. Copy the **Service ID** (e.g., `service_xxxxx`)

### Template ID
1. Go to Dashboard → Email Templates
2. Create a new template with this structure:

**Template Content:**
```
Name: Assessment Request Notification
Subject: New Assessment Request - {{fullName}}

Body:
From: {{fullName}} ({{email}})
Company: {{company}}
Interest Area: {{interestArea}}

Message:
{{message}}

---
This email was sent from the Assessment Request Form at gacuslaw2022.com
```

3. Copy the **Template ID** (e.g., `template_xxxxx`)

## Step 3: Update the Code

Open [pages/Contact.tsx](pages/Contact.tsx) and replace the placeholder values (around line 18):

```tsx
// Line 18 - Replace YOUR_PUBLIC_KEY
emailjs.init('YOUR_PUBLIC_KEY'); 

// Line 45 - Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID
await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  {...}
);
```

## Step 4: Test the Form

1. Run your application: `npm run dev`
2. Go to the Contact page
3. Fill out and submit the form
4. Check if the email arrives at `gacuslaw2022@gmail.com`

## What Happens on Submit

When a client submits the assessment request form:
1. ✅ Form data is captured (name, email, company, interest area, message)
2. ✅ Email is sent to `gacuslaw2022@gmail.com` with all the details
3. ✅ Client sees a success message
4. ✅ Form is cleared for the next submission

## Troubleshooting

**Email not received?**
- Check spam/trash folder
- Verify the template ID is correct
- Make sure the email service is activated in EmailJS dashboard

**Form not submitting?**
- Open browser console (F12) for error messages
- Verify all three credentials are correctly placed in Contact.tsx
- Check that the recipient email is verified in EmailJS

## Security Note

The Public Key is safe to expose in frontend code (it's designed for that). Never expose your EmailJS password in your code.
