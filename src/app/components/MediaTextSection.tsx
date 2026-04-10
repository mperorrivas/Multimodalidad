import { ReactNode } from 'react';

interface MediaTextSectionProps {
  media: ReactNode;
  title: string;
  description: string;
  reverse?: boolean;
}

export function MediaTextSection({
  media,
  title,
  description,
  reverse = false,
}: MediaTextSectionProps) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
        reverse ? 'lg:flex-row-reverse' : ''
      }`}
    >
      <div className={reverse ? 'lg:order-2' : 'lg:order-1'}>{media}</div>

      <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
        <h3 className="text-2xl sm:text-3xl font-bold text-black mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed text-justify">{description}</p>
      </div>
    </div>
  );
}
