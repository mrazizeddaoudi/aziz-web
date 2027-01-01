import React from 'react';
import { PageRoute } from '../types/portfolio';

export function buildRoutePath(route: PageRoute, projectSlug?: string | null): string {
  if (route === 'home' || route === 'not-found') return '/';
  if (route === 'projects' && projectSlug) return `/projects/${projectSlug}`;
  return `/${route}`;
}

export function isModifiedClick(event: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  );
}

interface InternalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  route: PageRoute;
  projectSlug?: string | null;
  onNavigate: (route: PageRoute, projectSlug?: string) => void;
}

export const InternalLink: React.FC<InternalLinkProps> = ({
  route,
  projectSlug,
  onNavigate,
  onClick,
  children,
  ...rest
}) => {
  const href = buildRoutePath(route, projectSlug);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || isModifiedClick(event)) return;
    event.preventDefault();
    onNavigate(route, projectSlug || undefined);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
