import { ReactNode } from 'react';

interface ContentSectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
  background?: 'white' | 'gray';
}

export function ContentSection({
  title,
  children,
  className = '',
  background = 'white',
}: ContentSectionProps) {
  return (
    <section
      className={`py-16 sm:py-20 ${
        background === 'gray' ? 'bg-gray-50' : 'bg-white'
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-12 text-center">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
