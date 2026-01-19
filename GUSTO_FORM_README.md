# Gusto Form Replica - Proof of Concept

A faithful recreation of Gusto's multi-step onboarding form, built with Next.js 14, React, and Tailwind CSS.

## 🎯 Overview

This proof of concept replicates the design and functionality of Gusto's user onboarding flow, featuring:

- **Split-screen layout** with illustration area and form content
- **Multi-step form flow** with state management
- **Button-style option selection** for survey questions
- **Form validation** with inline error messages
- **Password strength indicator** with visual feedback
- **Responsive design** that works on all devices
- **Dark mode support** throughout

## 📁 File Structure

```
src/components/
├── common/
│   ├── SplitFormLayout.tsx          # Split-screen layout component
│   ├── OptionButton.tsx             # Button-style option selector
│   ├── MultiStepForm.tsx            # Multi-step form state management
│   └── PasswordStrengthIndicator.tsx # Password validation UI
│
└── widgets/
    └── GustoForm/
        ├── GustoForm.tsx            # Main form wrapper
        ├── Step1Questions.tsx       # Initial questions screen
        ├── Step2AccountCreation.tsx # Account creation form
        └── Step3EmailVerification.tsx # Email verification screen

app/(pages)/
└── gusto-demo/
    └── page.tsx                     # Demo page route
```

## 🚀 How to View

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to: **http://localhost:3000/gusto-demo**

## 📋 Form Flow

### Step 1: Initial Questions
- How many employees do you have?
- How do you currently run payroll?
- How would you describe your business setting?

### Step 2: Account Creation
- Full name
- Work email (with validation)
- Company name
- Number of employees
- Company phone (optional)
- Password (with strength indicator)
- Confirm password (with match validation)

### Step 3: Email Verification
- Confirmation message
- Call-to-action to check email
- Optional feedback survey

## ✨ Key Features

### Split-Screen Layout
- **Left side (40%)**: Illustration area with decorative elements
- **Right side (60%)**: Form content with generous padding
- Responsive: Stacks vertically on mobile devices

### Multi-Step State Management
- Context-based state management using React hooks
- Form data persists across steps
- Navigation controls (next/prev/goToStep)
- Completion callback for final submission

### Form Validation
- Real-time validation on blur/submit
- Email format validation
- Password strength requirements:
  - 8+ characters
  - At least one letter
  - At least one number
- Password confirmation matching
- Inline error messages with red styling

### Password Strength Indicator
- Visual checklist of requirements
- Color-coded strength levels:
  - Red: Too weak (1 requirement met)
  - Yellow: Good (2 requirements met)
  - Green: Strong (all requirements met)

### Design Fidelity
- Matches Gusto's color scheme (coral/red primary actions)
- Generous spacing and modern typography
- Smooth transitions and hover states
- Accessible focus states with ring indicators

## 🎨 Styling

Built with **Tailwind CSS** using:
- Custom color scheme (primary blue, secondary colors)
- Dark mode support via `dark:` variants
- Gradient backgrounds for CTAs
- Shadow and blur effects for depth

## 🔧 Customization

### Change the illustration:
Edit `SplitFormLayout.tsx` and pass a custom `illustration` prop.

### Modify form questions:
Edit the `employeeOptions`, `payrollOptions`, or `businessSettingOptions` arrays in `Step1Questions.tsx`.

### Adjust validation rules:
Modify the `validateForm()` function in `Step2AccountCreation.tsx`.

### Change the color scheme:
Update the gradient classes in button components:
```tsx
// From:
bg-gradient-to-r from-red-500 to-orange-500

// To:
bg-gradient-to-r from-purple-500 to-pink-500
```

## 📱 Responsive Behavior

- **Desktop (lg+)**: Split-screen layout with illustration
- **Tablet (md)**: Split-screen with reduced padding
- **Mobile (<md)**: Stacked layout (illustration top, form bottom)

## ♿ Accessibility

- Proper label associations
- Focus management with visible focus rings
- Semantic HTML structure
- Keyboard navigation support
- Color contrast compliant

## 🔮 Future Enhancements

Potential additions for a production version:

- [ ] Integration with backend API
- [ ] Email verification with real tokens
- [ ] OAuth integration (Google, Microsoft)
- [ ] Progress indicator/stepper UI
- [ ] Form data persistence in localStorage
- [ ] Animated transitions between steps
- [ ] Custom illustrations matching brand
- [ ] Advanced phone number formatting
- [ ] Internationalization (i18n) support
- [ ] Analytics tracking for drop-off points

## 📝 License

This is a proof of concept for educational purposes, inspired by Gusto's design.

---

**Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS**
