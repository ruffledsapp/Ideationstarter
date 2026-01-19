'use client';

import React from 'react';

interface PasswordStrengthIndicatorProps {
  password: string;
}

interface PasswordRequirement {
  label: string;
  met: boolean;
}

/**
 * Password strength indicator inspired by Gusto's form validation
 */
export default function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
  const requirements: PasswordRequirement[] = [
    {
      label: 'Use 8 or more characters',
      met: password.length >= 8,
    },
    {
      label: 'Use a minimum of one letter',
      met: /[a-zA-Z]/.test(password),
    },
    {
      label: 'Use a minimum of one number',
      met: /[0-9]/.test(password),
    },
  ];

  const metCount = requirements.filter((req) => req.met).length;
  const totalCount = requirements.length;

  const getStrengthLabel = () => {
    if (metCount === 0) return '';
    if (metCount === 1) return 'Too weak';
    if (metCount === 2) return 'Good';
    return 'Strong';
  };

  const getStrengthColor = () => {
    if (metCount === 0) return '';
    if (metCount === 1) return 'text-red-500';
    if (metCount === 2) return 'text-yellow-500';
    return 'text-green-500';
  };

  if (password.length === 0) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600 dark:text-gray-400">Password strength:</span>
        <span className={`text-sm font-medium ${getStrengthColor()}`}>{getStrengthLabel()}</span>
      </div>
      <div className="space-y-1">
        {requirements.map((req, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center ${
                req.met
                  ? 'bg-primary text-white'
                  : 'border-2 border-gray-300 dark:border-gray-600'
              }`}
            >
              {req.met && (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
            <span
              className={`text-sm ${
                req.met
                  ? 'text-gray-900 dark:text-gray-100'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {req.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
