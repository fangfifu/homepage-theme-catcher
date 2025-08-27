import React from 'react';
import { Typography } from '@/components/ui/Typography';
import { cn } from '@/lib/utils';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  className?: string;
  sections?: FooterSection[];
  socialLinks?: Array<{
    platform: string;
    href: string;
    icon?: React.ReactNode;
  }>;
  copyright?: string;
  logo?: React.ReactNode;
}

const Footer = React.forwardRef<HTMLElement, FooterProps>(
  ({ 
    className, 
    sections = [],
    socialLinks = [],
    copyright,
    logo,
    ...props 
  }, ref) => {
    const defaultSections: FooterSection[] = [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '/features' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Documentation', href: '/docs' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Blog', href: '/blog' },
          { label: 'Contact', href: '/contact' },
        ],
      },
      {
        title: 'Support',
        links: [
          { label: 'Help Center', href: '/help' },
          { label: 'Community', href: '/community' },
          { label: 'Status', href: '/status' },
        ],
      },
    ];

    const footerSections = sections.length > 0 ? sections : defaultSections;

    return (
      <footer
        ref={ref}
        className={cn(
          'bg-primary-background border-t border-text-tertiary mt-auto',
          className
        )}
        {...props}
      >
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Logo and Description */}
            <div className="lg:col-span-1">
              {logo || (
                <Typography variant="h3" className="mb-4">
                  Homepage Theme Catcher
                </Typography>
              )}
              <Typography variant="secondary" className="mb-4 max-w-sm">
                Capture and analyze homepage themes and visual styles from websites with ease.
              </Typography>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section, index) => (
              <div key={index}>
                <Typography variant="h4" className="mb-4">
                  {section.title}
                </Typography>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Typography
                        as="a"
                        href={link.href}
                        variant="link-secondary"
                        className="hover:text-text-primary transition-colors duration-200"
                      >
                        {link.label}
                      </Typography>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-text-tertiary">
            <Typography variant="tertiary">
              {copyright || `© ${new Date().getFullYear()} Homepage Theme Catcher. All rights reserved.`}
            </Typography>
            
            {socialLinks.length > 0 && (
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                {socialLinks.map((social, index) => (
                  <Typography
                    key={index}
                    as="a"
                    href={social.href}
                    variant="link-secondary"
                    className="hover:text-text-primary transition-colors duration-200"
                  >
                    {social.icon || social.platform}
                  </Typography>
                ))}
              </div>
            )}
          </div>
        </div>
      </footer>
    );
  }
);
Footer.displayName = 'Footer';

export { Footer };