import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  backgroundBlur?: boolean;
}

export default function Section({ children, className = '', id, style, backgroundBlur = false }: SectionProps) {
  if (backgroundBlur) {
    return (
      <section 
        id={id} 
        className={`py-16 md:py-24 relative overflow-hidden ${className}`} 
        style={style}
      >
        <div className="absolute inset-0 -z-10" style={{
          backgroundImage: style?.backgroundImage as string,
          backgroundAttachment: style?.backgroundAttachment as string,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(4px)',
        }}></div>
        <div className="container-section relative z-10">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={`py-16 md:py-24 ${className}`} style={style}>
      <div className="container-section">
        {children}
      </div>
    </section>
  );
}
