'use client';

import React from 'react';

interface SplitFormLayoutProps {
  children: React.ReactNode;
  illustration?: React.ReactNode;
  illustrationBgColor?: string;
}

/**
 * Split-screen layout component inspired by Gusto's form design
 * Left side: Illustration area with decorative elements
 * Right side: Form content area
 */
export default function SplitFormLayout({
  children,
  illustration,
  illustrationBgColor = 'bg-gray-100 dark:bg-gray-800',
}: SplitFormLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Illustration */}
      <div className={`lg:w-2/5 ${illustrationBgColor} flex items-center justify-center p-8 lg:p-12`}>
        <div className="max-w-lg w-full">
          {illustration || (
            <div className="space-y-8">
              {/* Default illustration placeholder */}
              <div className="relative">
                {/* Decorative elements */}
                <div className="absolute -top-4 -left-4 w-32 h-32 opacity-20">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <path
                      d="M100,20 L120,80 L180,80 L135,115 L155,175 L100,140 L45,175 L65,115 L20,80 L80,80 Z"
                      fill="currentColor"
                      className="text-primary"
                    />
                  </svg>
                </div>
                <div className="absolute top-20 -right-8 w-24 h-24 opacity-20">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <path
                      d="M100,30 L130,70 L170,70 L140,95 L155,135 L100,110 L45,135 L60,95 L30,70 L70,70 Z"
                      fill="currentColor"
                      className="text-secondary"
                    />
                  </svg>
                </div>

                {/* Main illustration area */}
                <div className="relative bg-white dark:bg-gray-700 rounded-3xl p-12 shadow-lg">
                  <div className="space-y-6">
                    {/* Person at desk illustration (simplified) */}
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
                      </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="space-y-3">
                      <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-5/6"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-4/6"></div>
                    </div>

                    {/* Plants decoration */}
                    <div className="flex space-x-4">
                      <div className="w-16 h-16 bg-green-200 dark:bg-green-800 rounded-lg"></div>
                      <div className="w-12 h-16 bg-red-200 dark:bg-red-800 rounded-lg"></div>
                      <div className="w-16 h-16 bg-blue-200 dark:bg-blue-800 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                {/* Window decoration */}
                <div className="absolute -bottom-4 right-12 w-32 h-32 opacity-20">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <rect
                      x="40"
                      y="40"
                      width="120"
                      height="120"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-primary"
                      rx="20"
                    />
                    <line x1="100" y1="40" x2="100" y2="160" stroke="currentColor" strokeWidth="8" />
                    <line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="8" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right side - Form content */}
      <div className="lg:w-3/5 bg-white dark:bg-gray-900 flex items-center justify-center p-8 lg:p-12">
        <div className="max-w-xl w-full">{children}</div>
      </div>
    </div>
  );
}
