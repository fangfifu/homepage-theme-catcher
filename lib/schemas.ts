import { z } from 'zod';

// Color value schema
const ColorValue = z.string().regex(/^(rgb\(|rgba\(|#|hsl\(|hsla\(|var\()/, 'Invalid color format');

// Typography schemas
const TypographyStyle = z.object({
  fontSize: z.string(),
  fontWeight: z.string(),
  lineHeight: z.string(),
  color: ColorValue,
  margin: z.string().optional(),
});

const Typography = z.object({
  fontFamily: z.object({
    primary: z.string(),
  }),
  headings: z.object({
    h1: TypographyStyle,
    h2: TypographyStyle,
    h3: TypographyStyle,
    h4: TypographyStyle,
  }),
  body: TypographyStyle,
  links: z.object({
    primary: TypographyStyle,
    secondary: TypographyStyle,
    nav: TypographyStyle,
  }),
});

// Color schemas
const Colors = z.object({
  primary: z.object({
    background: ColorValue,
    foreground: ColorValue,
    muted: ColorValue,
    accent: ColorValue,
  }),
  surface: z.object({
    default: ColorValue,
    elevated: ColorValue,
    card: ColorValue,
    overlay: ColorValue,
  }),
  text: z.object({
    primary: ColorValue,
    secondary: ColorValue,
    tertiary: ColorValue,
    white: ColorValue,
  }),
  semantic: z.object({
    success: ColorValue,
    warning: ColorValue,
    error: ColorValue,
    info: ColorValue,
  }),
});

// Component schemas
const ButtonComponent = z.object({
  variants: z.object({
    primary: z.object({
      background: ColorValue,
      color: ColorValue,
      border: z.string(),
      borderRadius: z.string(),
    }),
    secondary: z.object({
      background: ColorValue,
      color: ColorValue,
      border: z.string(),
      borderRadius: z.string(),
    }),
    outline: z.object({
      background: ColorValue,
      color: ColorValue,
      border: z.string(),
      borderRadius: z.string(),
    }),
    ghost: z.object({
      background: ColorValue,
      color: ColorValue,
      border: z.string(),
      borderRadius: z.string(),
    }),
  }),
  sizes: z.object({
    sm: z.object({
      height: z.string(),
      padding: z.string(),
      fontSize: z.string(),
    }),
    default: z.object({
      height: z.string(),
      padding: z.string(),
      fontSize: z.string(),
    }),
    lg: z.object({
      height: z.string(),
      padding: z.string(),
      fontSize: z.string(),
    }),
    xl: z.object({
      height: z.string(),
      padding: z.string(),
      fontSize: z.string(),
    }),
  }),
  radius: z.object({
    none: z.string(),
    default: z.string(),
    primary: z.string(),
    full: z.string(),
  }),
});

const CardComponent = z.object({
  variants: z.object({
    default: z.object({
      background: ColorValue,
      border: z.string(),
      shadow: z.string(),
    }),
    elevated: z.object({
      background: ColorValue,
      border: z.string(),
      shadow: z.string(),
    }),
    outline: z.object({
      background: ColorValue,
      border: z.string(),
      shadow: z.string(),
    }),
  }),
  padding: z.object({
    none: z.string(),
    sm: z.string(),
    default: z.string(),
    lg: z.string(),
    xl: z.string(),
  }),
  radius: z.object({
    none: z.string(),
    default: z.string(),
    primary: z.string(),
    secondary: z.string(),
  }),
});

const Components = z.object({
  button: ButtonComponent,
  card: CardComponent,
});

// Layout schemas
const Layout = z.object({
  maxWidth: z.string(),
  spacing: z.object({
    xs: z.string(),
    sm: z.string(),
    md: z.string(),
    lg: z.string(),
    xl: z.string(),
    '2xl': z.string(),
  }),
  breakpoints: z.object({
    sm: z.string(),
    md: z.string(),
    lg: z.string(),
    xl: z.string(),
    '2xl': z.string(),
  }),
});

// Effects schemas
const Effects = z.object({
  backdropBlur: z.string(),
  borderRadius: z.object({
    button: z.object({
      primary: z.string(),
      secondary: z.string(),
    }),
  }),
  shadows: z.object({
    sm: z.string(),
    default: z.string(),
    lg: z.string(),
  }),
});

// Usage information schema
const Usage = z.object({
  description: z.string(),
  categories: z.array(z.string()),
  features: z.array(z.string()),
  inspiration: z.string(),
  samplePages: z.array(z.string()),
});

// Main theme schema
export const ThemeSchema = z.object({
  theme: z.object({
    name: z.string(),
    version: z.string(),
    description: z.string(),
  }),
  colors: Colors,
  typography: Typography,
  components: Components,
  layout: Layout,
  effects: Effects,
  usage: Usage,
});

// Component prop schemas
export const ButtonPropsSchema = z.object({
  variant: z.enum(['primary', 'secondary', 'card', 'outline', 'ghost']).optional(),
  size: z.enum(['sm', 'default', 'lg', 'xl']).optional(),
  radius: z.enum(['none', 'default', 'primary', 'full']).optional(),
  disabled: z.boolean().optional(),
  className: z.string().optional(),
  children: z.any(),
});

export const CarouselPropsSchema = z.object({
  slides: z.array(z.any()).min(1, 'At least one slide is required'),
  className: z.string().optional(),
  autoPlay: z.boolean().optional(),
  autoPlayIntervalMs: z.number().min(1000).max(30000).optional(),
  showIndicators: z.boolean().optional(),
  showArrows: z.boolean().optional(),
});

export const CardWithImagePropsSchema = z.object({
  imageSrc: z.string().url('Invalid image URL'),
  imageAlt: z.string().min(1, 'Alt text is required'),
  imagePriority: z.boolean().optional(),
  imageAspectRatio: z.enum(['16:9', '4:3', '1:1']).optional(),
  heading: z.any().optional(),
  subheading: z.any().optional(),
  body: z.any().optional(),
  footerContent: z.any().optional(),
  className: z.string().optional(),
});

export const AlertDialogPropsSchema = z.object({
  isOpen: z.boolean(),
  onClose: z.any().optional(),
  title: z.any().optional(),
  description: z.any().optional(),
  actionLabel: z.string().optional(),
});

export const ConfirmDialogPropsSchema = z.object({
  isOpen: z.boolean(),
  onConfirm: z.any().optional(),
  onCancel: z.any().optional(),
  title: z.any().optional(),
  description: z.any().optional(),
  confirmLabel: z.string().optional(),
  cancelLabel: z.string().optional(),
  modeless: z.boolean().optional(),
});

export const BadgePropsSchema = z.object({
  variant: z.enum([
    'default', 
    'secondary', 
    'success', 
    'destructive', 
    'warning', 
    'info', 
    'outline', 
    'ghost'
  ]).optional(),
  size: z.enum(['sm', 'default', 'lg']).optional(),
  className: z.string().optional(),
  children: z.any(),
});

export const AvatarPropsSchema = z.object({
  size: z.enum(['sm', 'default', 'lg', 'xl', '2xl']).optional(),
  className: z.string().optional(),
  children: z.any(),
});

export const SwitchPropsSchema = z.object({
  size: z.enum(['sm', 'default', 'lg']).optional(),
  label: z.string().optional(),
  checked: z.boolean().optional(),
  defaultChecked: z.boolean().optional(),
  onCheckedChange: z.any().optional(),
  disabled: z.boolean().optional(),
  className: z.string().optional(),
});

export const TabsPropsSchema = z.object({
  defaultValue: z.string().optional(),
  value: z.string().optional(),
  onValueChange: z.any().optional(),
  className: z.string().optional(),
  children: z.any(),
});

// Helper validation functions
export function validateTheme(theme: unknown) {
  return ThemeSchema.safeParse(theme);
}

export function validateComponentProps<T>(schema: z.ZodSchema<T>, props: unknown) {
  return schema.safeParse(props);
}

// Type exports
export type ThemeType = z.infer<typeof ThemeSchema>;
export type ButtonPropsType = z.infer<typeof ButtonPropsSchema>;
export type CarouselPropsType = z.infer<typeof CarouselPropsSchema>;
export type CardWithImagePropsType = z.infer<typeof CardWithImagePropsSchema>;
export type AlertDialogPropsType = z.infer<typeof AlertDialogPropsSchema>;
export type ConfirmDialogPropsType = z.infer<typeof ConfirmDialogPropsSchema>;
export type BadgePropsType = z.infer<typeof BadgePropsSchema>;
export type AvatarPropsType = z.infer<typeof AvatarPropsSchema>;
export type SwitchPropsType = z.infer<typeof SwitchPropsSchema>;
export type TabsPropsType = z.infer<typeof TabsPropsSchema>;