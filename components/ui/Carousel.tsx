"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { CarouselPropsSchema } from '@/lib/schemas';
import { useValidation } from '@/lib/validation';

export interface CarouselProps {
  slides: React.ReactNode[];
  className?: string;
  autoPlay?: boolean;
  autoPlayIntervalMs?: number;
  showIndicators?: boolean;
  showArrows?: boolean;
}

export const Carousel: React.FC<CarouselProps> = (props) => {
  const {
    slides,
    className,
    autoPlay = true,
    autoPlayIntervalMs = 5000,
    showIndicators = true,
    showArrows = true,
  } = props;

  // Validate props in development
  useValidation(CarouselPropsSchema, props, 'Carousel');

  const [currentIndex, setCurrentIndex] = React.useState<number>(0);
  const slideCount = slides.length;
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);

  const goToSlide = React.useCallback((index: number) => {
    if (slideCount === 0) return;
    const wrappedIndex = (index + slideCount) % slideCount;
    setCurrentIndex(wrappedIndex);
  }, [slideCount]);

  const goToPrev = React.useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const goToNext = React.useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  React.useEffect(() => {
    if (!autoPlay || slideCount <= 1) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideCount);
    }, autoPlayIntervalMs);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoPlay, autoPlayIntervalMs, slideCount]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') goToPrev();
      if (event.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToNext, goToPrev]);

  return (
    <div className={cn('relative w-full overflow-hidden', className)}>
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full shrink-0 grow-0 basis-full">
            {slide}
          </div>
        ))}
      </div>

      {showArrows && slideCount > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={goToPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-button-secondary bg-surface-elevated/80 text-text-primary hover:bg-surface-elevated px-3 py-2 shadow"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={goToNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-button-secondary bg-surface-elevated/80 text-text-primary hover:bg-surface-elevated px-3 py-2 shadow"
          >
            ›
          </button>
        </>
      )}

      {showIndicators && slideCount > 1 && (
        <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goToSlide(index)}
              className={cn(
                'h-2 w-2 rounded-full transition-colors',
                index === currentIndex ? 'bg-text-primary' : 'bg-text-tertiary/50 hover:bg-text-tertiary'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
};

Carousel.displayName = 'Carousel';

export default Carousel;


