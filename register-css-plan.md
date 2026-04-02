# Dark Glassmorphism Registration Page CSS Plan

## Current Structure (Register.jsx)
**Key elements**:
```
<div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100">
  <div className="bg-white/80 backdrop-blur-xl rounded-3xl">
    <!-- Header: CRMS brand, 'Create Account', 'Join CRMS today' -->
    {error && <div className="error">...</div>}
    <form>
      label + input: Full Name, Email, Password, Confirm Password
      <button>Sign Up</button>
    </form>
    <p>Already...? <Link>Sign in</Link></p>
  </div>
</div>
```

## Information Gathered
- Tailwind light theme - replace w/ custom dark CSS
- Dark bg: `#0f172a` (slate-900)
- Glassmorphism card: `backdrop-filter: blur(40px)`, `background: rgba(15,23,42,0.8)`
- Responsive form already good

## Plan
**1. Custom CSS** (`frontend-project/src/pages/register.css`):
```
:root {
  --dark-bg: #0f172a;
  --glass-bg: rgba(15,23,42,0.85);
  --glass-border: rgba(148,163,184,0.2);
  --input-border: #334155;
  --input-focus: #6366f1; /* indigo */
  --btn-gradient: linear-gradient(135deg, #4f46e5, #3730a3);
}
.register-container { background: var(--dark-bg); }
.register-card {
  background: var(--glass-bg);
  backdrop-filter: blur(40px);
  border: 1px solid var(--glass-border);
  box-shadow: 0 25px 50px rgba(0,0,0,0.25);
}
```

**2. Update JSX classes**:
- Container: `register-container min-h-screen flex-center`
- Card: `register-card`
- Inputs: `register-input`
- Button: `register-btn`
- Dark text colors

**3. Effects**:
- Inputs: Subtle `#334155` border → indigo focus ring + glow
- Button: Indigo-blue gradient, hover scale + shine
- Mobile: Stack perfectly, larger touch targets

**Files**:
- Create `frontend-project/src/pages/register.css`
- Update `Register.jsx` classes + import CSS
- Test responsive

Approve? Match Login page too? Custom CSS file OK?
