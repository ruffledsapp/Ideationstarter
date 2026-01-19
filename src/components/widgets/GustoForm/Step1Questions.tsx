'use client';

import React, { useState } from 'react';
import OptionButton from '~/components/common/OptionButton';
import { useMultiStepForm } from '~/components/common/MultiStepForm';

/**
 * Step 1: Initial questions screen inspired by Gusto's onboarding
 * Collects basic business information with button-style options
 */
export default function Step1Questions() {
  const { formData, updateFormData, nextStep } = useMultiStepForm();

  const [employeeCount, setEmployeeCount] = useState<string>(formData.employeeCount || '');
  const [payrollMethod, setPayrollMethod] = useState<string>(formData.payrollMethod || '');
  const [businessSetting, setBusinessSetting] = useState<string>(formData.businessSetting || '');

  const employeeOptions = [
    '0-2 employees',
    '3-9 employees',
    '10-24 employees',
    '25-99 employees',
    '100+ employees',
  ];

  const payrollOptions = [
    "We're new to running payroll",
    'We use another online payroll software',
    'We do it ourselves manually',
  ];

  const businessSettingOptions = [
    'Remote team',
    'Single office location',
    'Multiple office locations',
    'Mix of remote and office',
  ];

  const handleContinue = () => {
    if (employeeCount && payrollMethod && businessSetting) {
      updateFormData({
        employeeCount,
        payrollMethod,
        businessSetting,
      });
      nextStep();
    }
  };

  const isFormValid = employeeCount && payrollMethod && businessSetting;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Get started with Gusto
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          We offer one intuitive place to manage payroll, benefits, and HR for your business.
        </p>
        <p className="text-sm">
          Already use Gusto?{' '}
          <a href="#" className="text-primary hover:underline font-medium">
            Sign in
          </a>
        </p>
      </div>

      {/* Question 1: Employee Count */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            How many employees do you have, including yourself?
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            We support growing businesses at any stage.
          </p>
        </div>
        <div className="space-y-3">
          {employeeOptions.map((option) => (
            <OptionButton
              key={option}
              label={option}
              isSelected={employeeCount === option}
              onClick={() => setEmployeeCount(option)}
            />
          ))}
        </div>
      </div>

      {/* Question 2: Payroll Method */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          How do you currently run payroll?
        </h2>
        <div className="space-y-3">
          {payrollOptions.map((option) => (
            <OptionButton
              key={option}
              label={option}
              isSelected={payrollMethod === option}
              onClick={() => setPayrollMethod(option)}
            />
          ))}
        </div>
      </div>

      {/* Question 3: Business Setting */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          How would you describe your business setting?
        </h2>
        <div className="space-y-3">
          {businessSettingOptions.map((option) => (
            <OptionButton
              key={option}
              label={option}
              isSelected={businessSetting === option}
              onClick={() => setBusinessSetting(option)}
            />
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="pt-4">
        <button
          type="button"
          onClick={handleContinue}
          disabled={!isFormValid}
          className={`
            w-full py-4 px-6 rounded-lg font-medium text-white transition-all duration-200
            ${
              isFormValid
                ? 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 shadow-lg'
                : 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed'
            }
          `}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
