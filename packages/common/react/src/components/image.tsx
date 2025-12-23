import { Image as BaseImage, type ImageProps as BaseImageProps } from "@unpic/react";
import React, { type SyntheticEvent, useEffect, useState } from "react";

type ImageProps = Omit<BaseImageProps, "src"> & {
  src?: string | null;
  fallbackSrc?: string;
  fallbackComponent?: React.ReactNode;
};

export function Image({ src, fallbackSrc, fallbackComponent, onError, ...props }: ImageProps) {
  const [error, setError] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reset error state when src changes
  useEffect(() => setError(false), [src]);

  const handleError = (event: SyntheticEvent<HTMLImageElement, Event>) => {
    setError(true);
    onError?.(event);
  };

  const imageSrc = src || fallbackSrc;
  if (!imageSrc || error) return fallbackComponent;

  return <BaseImage {...(props as BaseImageProps)} onError={handleError} src={imageSrc} />;
}
