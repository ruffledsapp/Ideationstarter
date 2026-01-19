'use client';

import React from 'react';
import SplitFormLayout from '~/components/common/SplitFormLayout';
import { MultiStepFormProvider, FormStep } from '~/components/common/MultiStepForm';
import Step1Questions from './Step1Questions';
import Step2AccountCreation from './Step2AccountCreation';
import Step3EmailVerification from './Step3EmailVerification';

/**
 * Main Gusto-inspired multi-step form component
 * Combines all form steps with split-screen layout
 */
export default function GustoForm() {
  const handleFormComplete = (formData: Record<string, any>) => {
    console.log('Form completed with data:', formData);
    // In a real implementation, this would submit the data to an API
  };

  return (
    <SplitFormLayout illustrationBgColor="bg-gradient-to-br from-gray-100 via-blue-50 to-gray-100 dark:from-gray-800 dark:via-blue-900/20 dark:to-gray-800">
      <MultiStepFormProvider onComplete={handleFormComplete}>
        <FormStep>
          <Step1Questions />
        </FormStep>
        <FormStep>
          <Step2AccountCreation />
        </FormStep>
        <FormStep>
          <Step3EmailVerification />
        </FormStep>
      </MultiStepFormProvider>
    </SplitFormLayout>
  );
}
