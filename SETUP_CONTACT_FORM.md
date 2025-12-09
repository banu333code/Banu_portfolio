# 📧 Contact Form Setup Guide

Your contact form is ready! Currently it uses a **mailto fallback** (opens email client).

## ⚡ Quick Setup - Formspree (Recommended - 2 minutes)

### Step 1: Create Formspree Account
1. Go to: **https://formspree.io/**
2. Click **"Sign Up"** (it's free)
3. Use your email: **banuprakash2531@gmail.com**

### Step 2: Create Form
1. After signing up, click **"New Form"**
2. Give it a name: "Portfolio Contact Form"
3. Copy your **Form ID** (looks like: `xyz123abc` or `abc456def`)

### Step 3: Update Your Code
Open `script.js` and find this line (around line 173):

```javascript
const FORMSPREE_ID = 'YOUR_FORMSPREE_ID';
```

Replace `'YOUR_FORMSPREE_ID'` with your actual Form ID:

```javascript
const FORMSPREE_ID = 'xyz123abc';  // Your actual Form ID here
```

### Step 4: Done! ✨
1. Save the file
2. Test the form on your portfolio
3. Check your **Formspree dashboard** or **email** for messages

---

## 📬 Where Messages Go

- **Formspree Dashboard**: https://formspree.io/forms
- **Your Email**: Messages will be forwarded to **banuprakash2531@gmail.com** (if you enable email notifications in Formspree settings)

---

## 🔄 Current Behavior (Without Setup)

Right now, if Formspree is not configured, the form will:
- Open your default email client
- Pre-fill with the visitor's message
- Send to: banuprakash2531@gmail.com

This works, but Formspree is better because:
- ✅ Messages go directly to your email
- ✅ You get a nice dashboard to manage messages
- ✅ Works on all devices
- ✅ Free plan allows 50 submissions/month

---

## 🆘 Need Help?

If you need help setting this up, just let me know!

