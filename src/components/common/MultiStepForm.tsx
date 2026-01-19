'use client';

import React, { useState, createContext, useContext } from 'react';

interface MultiStepFormContextValue {
  currentStep: number;
  totalSteps: number;
  formData: Record<string, any>;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  updateFormData: (data: Record<string, any>) => void;
  resetForm: () => void;
}

const MultiStepFormContext = createContext<MultiStepFormContextValue | undefined>(undefined);

export function useMultiStepForm() {
  const context = useContext(MultiStepFormContext);
  if (!context) {
    throw new Error('useMultiStepForm must be used within MultiStepFormProvider');
  }
  return context;
}

interface MultiStepFormProps {
  children: React.ReactNode;
  initialStep?: number;
  onComplete?: (formData: Record<string, any>) => void;
}

/**
 * Multi-step form provider that manages form state and navigation
 * Inspired by Gusto's multi-step onboarding flow
 */
export function MultiStepFormProvider({ children, initialStep = 0, onComplete }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const steps = React.Children.toArray(children);
  const totalSteps = steps.length;

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else if (onComplete) {
      onComplete(formData);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };

  const updateFormData = (data: Record<string, any>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const resetForm = () => {
    setCurrentStep(initialStep);
    setFormData({});
  };

  const value: MultiStepFormContextValue = {
    currentStep,
    totalSteps,
    formData,
    nextStep,
    prevStep,
    goToStep,
    updateFormData,
    resetForm,
  };

  return (
    <MultiStepFormContext.Provider value={value}>
      <div className="multi-step-form">{steps[currentStep]}</div>
    </MultiStepFormContext.Provider>
  );
}

interface FormStepProps {
  children: React.ReactNode;
}

/**
 * Individual form step component
 */
export function FormStep({ children }: FormStepProps) {
  return <div className="form-step">{children}</div>;
}
