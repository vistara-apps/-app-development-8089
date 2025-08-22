import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * A utility function that combines clsx and tailwind-merge
 * This allows for conditional class names and proper merging of tailwind classes
 * 
 * @param inputs - Class values to be merged
 * @returns Merged class string
 * 
 * @example
 * cn('px-2 py-1', condition && 'bg-blue-500', 'text-white')
 * // If condition is true: 'px-2 py-1 bg-blue-500 text-white'
 * // If condition is false: 'px-2 py-1 text-white'
 * 
 * @example
 * cn('px-2', 'px-4') // 'px-4' (tailwind classes are properly merged)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

