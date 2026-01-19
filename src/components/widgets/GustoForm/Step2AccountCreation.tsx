'use client';

import React, { useState } from 'react';
import { useMultiStepForm } from '~/components/common/MultiStepForm';
import PasswordStrengthIndicator from '~/components/common/PasswordStrengthIndicator';
import { IconBrandGoogle } from '@tabler/icons-react';

/**
 * Step 2: Account creation form inspired by Gusto's onboarding
 * Includes form validation and password strength indicator
 */
export default function Step2AccountCreation() {
  const { formData, updateFormData, nextStep } = useMultiStepForm();

  const [fullName, setFullName] = useState<string>(formData.fullName || '');
  const [workEmail, setWorkEmail] = useState<string>(formData.workEmail || '');
  const [companyName, setCompanyName] = useState<string>(formData.companyName || '');
  const [numEmployees, setNumEmployees] = useState<string>(formData.numEmployees || '');
  const [companyPhone, setCompanyPhone] = useState<string>(formData.companyPhone || '');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!workEmail.trim()) {
      newErrors.workEmail = 'Work email is required';
    } else if (!validateEmail(workEmail)) {
      newErrors.workEmail = 'Please enter a valid email address';
    }

    if (!companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!numEmployees.trim()) {
      newErrors.numEmployees = 'Number of employees is required';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/[a-zA-Z]/.test(password)) {
      newErrors.password = 'Password must contain at least one letter';
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = 'Password must contain at least one number';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      updateFormData({
        fullName,
        workEmail,
        companyName,
        numEmployees,
        companyPhone,
        password,
      });
      nextStep();
    }
  };

  const handleGoogleSignup = () => {
    // Placeholder for Google signup
    alert('Google signup would be implemented here');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Thanks!</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Finish creating your account and don't pay a cent until you run your first payroll.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Google Signup Button */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          className="w-full py-3 px-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          <IconBrandGoogle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          <span className="font-medium text-gray-700 dark:text-gray-300">Sign up with Google</span>
        </button>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white dark:bg-gray-900 text-gray-500">or</span>
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Full name
          </label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 ${
              errors.fullName
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:border-primary'
            } bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20`}
            placeholder="Bohdan Vivcharuk"
          />
          {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>}
        </div>

        {/* Work Email */}
        <div>
          <label htmlFor="workEmail" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Work email
          </label>
          <input
            type="email"
            id="workEmail"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 ${
              errors.workEmail
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:border-primary'
            } bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20`}
            placeholder="bodya27b@gmail.com"
          />
          {errors.workEmail && <p className="mt-1 text-sm text-red-500">{errors.workEmail}</p>}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Company name
          </label>
          <input
            type="text"
            id="companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 ${
              errors.companyName
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:border-primary'
            } bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20`}
            placeholder="Bohdan"
          />
          {errors.companyName && <p className="mt-1 text-sm text-red-500">{errors.companyName}</p>}
        </div>

        {/* Number of Employees and Company Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="numEmployees" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              No. of employees
            </label>
            <input
              type="number"
              id="numEmployees"
              value={numEmployees}
              onChange={(e) => setNumEmployees(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border-2 ${
                errors.numEmployees
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-300 dark:border-gray-600 focus:border-primary'
              } bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20`}
              placeholder="2"
            />
            {errors.numEmployees && <p className="mt-1 text-sm text-red-500">{errors.numEmployees}</p>}
          </div>

          <div>
            <label htmlFor="companyPhone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Company phone
            </label>
            <input
              type="tel"
              id="companyPhone"
              value={companyPhone}
              onChange={(e) => setCompanyPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 focus:border-primary bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="(555) 012-3456"
            />
          </div>
        </div>

        {/* Set Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Set password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border-2 ${
                errors.password
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-300 dark:border-gray-600 focus:border-primary'
              } bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80 text-sm font-medium"
            >
              {showPassword ? 'hide' : 'show'}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
          <PasswordStrengthIndicator password={password} />
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Confirm password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border-2 ${
                errors.confirmPassword
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-300 dark:border-gray-600 focus:border-primary'
              } bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80 text-sm font-medium"
            >
              {showConfirmPassword ? 'hide' : 'show'}
            </button>
          </div>
          {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-4 px-6 rounded-lg font-medium text-white bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 shadow-lg transition-all duration-200"
        >
          Create account
        </button>

        {/* Footer Links */}
        <div className="text-center space-y-2">
          <p className="text-sm">
            Already use Gusto?{' '}
            <a href="#" className="text-primary hover:underline font-medium">
              Sign in here
            </a>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            By creating an account, you agree to the{' '}
            <a href="#" className="text-primary hover:underline">
              terms & conditions
            </a>
            , the{' '}
            <a href="#" className="text-primary hover:underline">
              payroll terms
            </a>
            , and our{' '}
            <a href="#" className="text-primary hover:underline">
              privacy policy
            </a>
            .
          </p>
        </div>
      </form>
    </div>
  );
}
