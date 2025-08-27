import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter,
  type CardProps
} from './Card';

type AspectRatio = '16:9' | '4:3' | '1:1';

export interface CardWithImageProps extends CardProps {
  imageSrc: string;
  imageAlt: string;
  imagePriority?: boolean;
  imageAspectRatio?: AspectRatio;
  heading?: React.ReactNode;
  subheading?: React.ReactNode;
  body?: React.ReactNode;
  footerContent?: React.ReactNode;
}

function getAspectRatioClass(aspect: AspectRatio | undefined): string {
  switch (aspect) {
    case '4:3':
      return 'aspect-[4/3]';
    case '1:1':
      return 'aspect-square';
    case '16:9':
    default:
      return 'aspect-video';
  }
}

export const CardWithImage: React.FC<CardWithImageProps> = ({
  imageSrc,
  imageAlt,
  imagePriority = false,
  imageAspectRatio = '16:9',
  heading,
  subheading,
  body,
  footerContent,
  className,
  padding,
  radius,
  variant,
  ...rest
}) => {
  const aspectClass = getAspectRatioClass(imageAspectRatio);
  const radiusClass = radius === 'none' ? '' : 'rounded-button-secondary';

  return (
    <Card className={className} padding={padding} radius={radius} variant={variant} {...rest}>
      <div className={cn('relative w-full overflow-hidden', aspectClass, radiusClass)}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={imagePriority}
          className="object-cover"
          sizes="(min-width: 1024px) 600px, 100vw"
        />
      </div>
      {(heading || subheading) && (
        <CardHeader>
          {heading && <CardTitle>{heading}</CardTitle>}
          {subheading && <CardDescription>{subheading}</CardDescription>}
        </CardHeader>
      )}
      {body && <CardContent>{body}</CardContent>}
      {footerContent && <CardFooter>{footerContent}</CardFooter>}
    </Card>
  );
};

CardWithImage.displayName = 'CardWithImage';

export default CardWithImage;


