export interface ThemeColors {
  primary: {
    background: string;
    foreground: string;
    muted: string;
    accent: string;
  };
  surface: {
    default: string;
    elevated: string;
    card: string;
    overlay: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    white: string;
  };
  semantic: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
}

export interface ThemeTypography {
  fontFamily: {
    primary: string;
  };
  headings: {
    h1: TypographyStyle;
    h2: TypographyStyle;
    h3: TypographyStyle;
    h4: TypographyStyle;
  };
  body: TypographyStyle;
}

export interface TypographyStyle {
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  color: string;
  margin?: string;
}

export interface ThemeComponents {
  buttons: {
    primary: ComponentStyle;
    secondary: ComponentStyle;
    card: ComponentStyle;
  };
  links: {
    primary: ComponentStyle;
    secondary: ComponentStyle;
    navigation: ComponentStyle;
  };
  navigation: {
    header: ComponentStyle;
    main: ComponentStyle;
  };
  cards: {
    default: ComponentStyle;
  };
}

export interface ComponentStyle {
  backgroundColor?: string;
  color?: string;
  border?: string;
  borderRadius?: string;
  padding?: string;
  fontSize?: string;
  fontWeight?: string;
  boxShadow?: string;
  textTransform?: string;
  textDecoration?: string;
  backdropFilter?: string;
}

export interface ThemeLayout {
  spacing: Record<string, string>;
  borderRadius: Record<string, string>;
  container: {
    maxWidth: string;
    padding: string;
  };
}

export interface ThemeEffects {
  transitions: Record<string, string>;
  animations: Record<string, string>;
  backdrop: {
    blur: string;
    opacity: string;
  };
}

export interface ThemeUsage {
  darkMode: boolean;
  primaryFont: string;
  designPhilosophy: string;
  keyFeatures: string[];
}

export interface Theme {
  theme: {
    name: string;
    version: string;
    description: string;
  };
  colors: ThemeColors;
  typography: ThemeTypography;
  components: ThemeComponents;
  layout: ThemeLayout;
  effects: ThemeEffects;
  usage: ThemeUsage;
}