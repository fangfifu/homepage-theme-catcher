export default function AppleComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        // Apple Korea 테마 CSS 커스텀 프로퍼티 전역 적용
        '--primary-background': 'rgb(255, 255, 255)',
        '--surface-elevated': 'rgb(251, 251, 253)',
        '--surface-card': 'rgb(247, 247, 247)',
        '--surface-default': 'rgb(255, 255, 255)',
        '--text-primary': 'rgb(29, 29, 31)',
        '--text-secondary': 'rgb(110, 110, 115)',
        '--text-tertiary': 'rgb(134, 134, 139)',
        '--text-white': 'rgb(255, 255, 255)',
        '--primary-accent': 'rgb(0, 113, 227)',
        '--primary-foreground': 'rgb(29, 29, 31)',
        '--primary-muted': 'rgb(134, 134, 139)',
        '--border-color': 'rgb(210, 210, 215)',
        '--semantic-success': 'rgb(40, 205, 65)',
        '--semantic-warning': 'rgb(255, 149, 0)',
        '--semantic-error': 'rgb(255, 69, 58)',
        '--semantic-info': 'rgb(0, 113, 227)',
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}