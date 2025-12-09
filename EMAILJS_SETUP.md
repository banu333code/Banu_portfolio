# How to Set Up EmailJS for Contact Form

Your contact form is now configured to send emails using EmailJS. Follow these steps to receive messages:

## Step 1: Create EmailJS Account (Free)

1. Go to https://www.emailjs.com/
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Email Service

1. In EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose **"Gmail"** (or any email provider you use)
4. Connect your email account (banuprakash2531@gmail.com)
5. Copy the **Service ID** (e.g., `service_xxxxxxx`)

## Step 3: Create Email Template

1. Go to **"Email Templates"** in dashboard
2. Click **"Create New Template"**
3. Use this template:

```
Subject: {{subject}}

From: {{user_name}}
Email: {{user_email}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

4. Save and copy the **Template ID** (e.g., `template_xxxxxxx`)

## Step 4: Get Your Public Key

1. Go to **"Account"** → **"General"**
2. Copy your **Public Key** (e.g., `xxxxxxxxxxxxx`)

## Step 5: Update the Code

Open `script.js` and replace these three values:

```javascript
// Line ~174: Replace YOUR_PUBLIC_KEY
emailjs.init("YOUR_PUBLIC_KEY");

// Line ~186: Replace YOUR_SERVICE_ID
const serviceID = 'YOUR_SERVICE_ID';

// Line ~187: Replace YOUR_TEMPLATE_ID
const templateID = 'YOUR_TEMPLATE_ID';
```

## Example:

```javascript
emailjs.init("abc123xyz789");

const serviceID = 'service_gmail123';
const templateID = 'template_abc456';
```

## Step 6: Test It!

1. Save the files
2. Open your portfolio in a browser
3. Fill out and submit the contact form
4. Check your email inbox (banuprakash2531@gmail.com)

## Alternative: Use Formspree (Even Easier!)

If EmailJS seems complicated, you can use Formspree:

1. Go to https://formspree.io/
2. Sign up for free
3. Create a new form
4. Get your form endpoint (e.g., `https://formspree.io/f/YOUR_FORM_ID`)
5. Update the form in `index.html`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" class="contact-form">
```

6. Remove the EmailJS code from `script.js`

## Need Help?

If you need assistance setting this up, let me know!

