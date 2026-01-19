'use client';

import React from 'react';

interface OptionButtonProps {
  label: string;
  isSelected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

/**
 * Large button-style option selector inspired by Gusto's form design
 * Used for multiple choice questions
 */
export default function OptionButton({ label, isSelected = false, onClick, disabled = false }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full px-6 py-4 text-left rounded-lg border-2 transition-all duration-200
        ${
          isSelected
            ? 'border-primary bg-blue-50 dark:bg-blue-900/20 text-primary font-medium'
            : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:border-gray-400 dark:hover:border-gray-500'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-gray-900
      `}
    >
      {label}
    </button>
  );
}
