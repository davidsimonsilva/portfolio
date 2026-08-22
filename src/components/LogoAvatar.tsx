import React, { useState } from 'react';

interface LogoAvatarProps {
  logoUrl?: string;
  alt: string;
  fallback: React.ReactNode;
}

export const LogoAvatar: React.FC<LogoAvatarProps> = ({ logoUrl, alt, fallback }) => {
  const [error, setError] = useState(false);

  if (logoUrl && !error) {
    return (
      <img
        src={logoUrl}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain rounded-md"
        onError={() => setError(true)}
      />
    );
  }

  return <>{fallback}</>;
};
