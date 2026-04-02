# Login Page CSS Plan - Consistent w/ Register Dark Glassmorphism

## Goal: Match Register design exactly (same CSS vars/classes where possible)

**Structure**:
```
<div className="login-container">
  <div className="login-card">
    <div className="login-header">
      CRMS brand
      'Welcome Back'
      'Sign in to your account'
    </div>
    <form className="login-form">
      Email + Password (reuse .form-group, .form-label, .login-input)
      <button className="login-btn">Sign In</button>
    </form>
    <div className="login-footer">
      "Don't have...? Register here"
    </div>
  </div>
</div>
```

## Plan
**1. login.css**: Reuse register.css vars (`--dark-bg` etc.). Add `--btn-blue-gradient: linear-gradient(135deg, #3b82f6, #1d4ed8)`
- `.login-container/.login-card`: Copy register styles
- `.login-input`: Reuse register-input
- `.login-btn`: Blue gradient variant
- Hover effects on inputs/button (already in register.css)

**2. Update Login.jsx**:
- Import `./login.css`
- Replace Tailwind → new classes
- Consistent header/form/footer

**3. Differences**:
- Title: "Welcome Back" 
- Fields: Email/Password only
- Link: "Register here" 
- Button: Blue gradient "Sign In"

**Benefits**: Perfect visual consistency, DRY code, mobile-perfect.

Create login.css + update Login.jsx now?
