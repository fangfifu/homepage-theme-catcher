import { validateThemeFile, formatValidationErrors } from './validation';
import { ThemeSchema } from './schemas';

/**
 * Validates a theme JSON file and provides detailed feedback
 */
export async function validateTheme(themePath: string) {
  try {
    // In a real implementation, you would read the file here
    // For demo purposes, we'll use the linear theme
    const { default: linearTheme } = await import('@/themes_json/linear_theme.json');
    
    const result = validateThemeFile(linearTheme);
    
    if (result.success) {
      console.log('✅ Theme validation passed');
      return {
        valid: true,
        theme: result.data,
        errors: null,
      };
    } else {
      const formattedErrors = formatValidationErrors(result.error);
      console.error('❌ Theme validation failed:', formattedErrors);
      
      return {
        valid: false,
        theme: null,
        errors: formattedErrors,
      };
    }
  } catch (error) {
    console.error('Failed to validate theme:', error);
    return {
      valid: false,
      theme: null,
      errors: { file: 'Failed to load theme file' },
    };
  }
}

/**
 * CLI tool for theme validation (for development)
 */
export function createThemeValidator() {
  return {
    validate: validateTheme,
    schema: ThemeSchema,
    
    // Helper to check specific theme sections
    validateColors: (colors: unknown) => ThemeSchema.shape.colors.safeParse(colors),
    validateTypography: (typography: unknown) => ThemeSchema.shape.typography.safeParse(typography),
    validateComponents: (components: unknown) => ThemeSchema.shape.components.safeParse(components),
    validateLayout: (layout: unknown) => ThemeSchema.shape.layout.safeParse(layout),
    validateEffects: (effects: unknown) => ThemeSchema.shape.effects.safeParse(effects),
    
    // Get schema documentation
    getSchemaDoc: () => ({
      description: 'Theme JSON validation schema',
      requiredSections: [
        'theme (metadata)',
        'colors (color palette)',
        'typography (fonts and text styles)',
        'components (component-specific styles)',
        'layout (spacing and breakpoints)',
        'effects (shadows, blur, etc.)',
        'usage (theme information)'
      ],
      examples: {
        colors: {
          primary: { background: 'rgb(8, 9, 10)', foreground: 'rgb(247, 248, 248)' },
          surface: { default: 'rgb(8, 9, 10)', elevated: 'rgb(20, 21, 22)' }
        },
        typography: {
          fontFamily: { primary: 'Inter Variable, sans-serif' },
          headings: { h1: { fontSize: '64px', fontWeight: '510' } }
        }
      }
    })
  };
}

// Export singleton validator
export const themeValidator = createThemeValidator();