import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const ADMIN_BASE_PATH = process.env.NEXT_PUBLIC_ADMIN_BASE_PATH || '';

export function adminApiUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${ADMIN_BASE_PATH}${normalized}`;
}

export function publicSiteUrl(path = ''): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  const fallback = ADMIN_BASE_PATH ? '' : 'http://localhost:3000';
  const base = (configured || fallback).replace(/\/$/, '');
  if (!path) {
    return base || '/';
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
