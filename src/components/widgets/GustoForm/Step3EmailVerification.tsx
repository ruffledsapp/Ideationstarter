'use client';

import React, { useState } from 'react';
import { useMultiStepForm } from '~/components/common/MultiStepForm';
import { IconMail } from '@tabler/icons-react';

/**
 * Step 3: Email verification screen inspired by Gusto's onboarding
 * Prompts user to check their email and optionally provide feedback
 */
export default function Step3EmailVerification() {
  const { formData } = useMultiStepForm();
  const [hearAbout, setHearAbout] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real implementation, this would send the survey data
  };

  const handleCheckEmail = () => {
    // In a real implementation, this would open the user's email client
    window.open(`https://mail.google.com`, '_blank');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-8">
        {/* Email Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
            <IconMail className="w-10 h-10 text-primary" />
          </div>
        </div>

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Check your email</h1>
          <p className="text-gray-600 dark:text-gray-400">Almost there! We sent you an email to confirm.</p>
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Click the link in your inbox to verify your email. Once that's done, we can get{' '}
            <span className="font-semibold">{formData.fullName || 'Bohdan'}</span> set up with better payroll and
            benefits.
          </p>
          <button
            type="button"
            onClick={handleCheckEmail}
            className="w-full py-3 px-6 rounded-lg font-medium text-white bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 shadow-lg transition-all duration-200"
          >
            Check your Gmail inbox
          </button>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Questions?{' '}
            <a href="#" className="text-primary hover:underline">
              Contact us
            </a>
          </p>
        </div>

        {/* Survey Question */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="hearAbout" className="block text-lg font-semibold text-gray-900 dark:text-white">
            How did you hear about us?
          </label>
          <select
            id="hearAbout"
            value={hearAbout}
            onChange={(e) => setHearAbout(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Select an option</option>
            <option value="search">Search engine (Google, Bing, etc.)</option>
            <option value="social">Social media</option>
            <option value="referral">Referral from friend or colleague</option>
            <option value="advertisement">Advertisement</option>
            <option value="blog">Blog or publication</option>
            <option value="other">Other</option>
          </select>

          <button
            type="submit"
            disabled={!hearAbout}
            className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
              hearAbout
                ? 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white shadow-lg'
                : 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Submit
          </button>

          {isSubmitted && (
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <p className="text-green-700 dark:text-green-300 font-medium">
                Thanks for your feedback! We'll be in touch soon.
              </p>
            </div>
          )}
        </form>

        {/* Preview Cards - Simulating the email/dashboard preview from the design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg"></div>
              <div className="space-y-1">
                <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-24"></div>
                <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-16"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
              <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-5/6"></div>
              <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-4/6"></div>
            </div>
            <div className="pt-2">
              <div className="h-8 bg-primary/10 rounded-lg"></div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg p-6 space-y-4">
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-5/6"></div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-32"></div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-40"></div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-36"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
