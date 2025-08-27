import { z } from 'zod';

export class ValidationError extends Error {
  constructor(
    message: string,
    public errors: z.ZodError
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

/**
 * Validates data against a Zod schema and returns typed result or throws ValidationError
 */
export function validateStrict<T>(schema: z.ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  
  if (!result.success) {
    throw new ValidationError(
      `Validation failed: ${result.error.issues.map(i => i.message).join(', ')}`,
      result.error
    );
  }
  
  return result.data;
}

/**
 * Validates data against a Zod schema and returns safe result
 */
export function validateSafe<T>(schema: z.ZodSchema<T>, data: unknown) {
  return schema.safeParse(data);
}

/**
 * React hook for validating component props during development
 */
export function useValidation<T>(schema: z.ZodSchema<T>, props: unknown, componentName: string) {
  if (process.env.NODE_ENV === 'development') {
    const result = schema.safeParse(props);
    
    if (!result.success) {
      console.warn(
        `[${componentName}] Invalid props:`,
        result.error.issues.map(issue => ({
          path: issue.path.join('.'),
          message: issue.message,
        }))
      );
    }
    
    return result;
  }
  
  return { success: true, data: props as T };
}

/**
 * Validator for theme JSON files
 */
export function validateThemeFile(themeData: unknown) {
  const { ThemeSchema } = require('./schemas');
  return validateSafe(ThemeSchema, themeData);
}

/**
 * Runtime prop validation for components
 */
export function withValidation<P extends Record<string, any>>(
  Component: React.ComponentType<P>,
  schema: z.ZodSchema<P>,
  componentName: string
) {
  const WrappedComponent = (props: P) => {
    if (process.env.NODE_ENV === 'development') {
      const validation = schema.safeParse(props);
      
      if (!validation.success) {
        console.error(
          `[${componentName}] Prop validation failed:`,
          validation.error.format()
        );
      }
    }
    
    const React = require('react');
    return React.createElement(Component, props);
  };
  
  WrappedComponent.displayName = `WithValidation(${componentName})`;
  return WrappedComponent;
}

/**
 * Helper to extract validation errors in a user-friendly format
 */
export function formatValidationErrors(error: z.ZodError): Record<string, string> {
  const formatted: Record<string, string> = {};
  
  error.issues.forEach(issue => {
    const path = issue.path.join('.');
    formatted[path] = issue.message;
  });
  
  return formatted;
}