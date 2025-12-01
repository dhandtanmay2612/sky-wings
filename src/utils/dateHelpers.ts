/**
 * Utility functions for date validation and formatting
 */

/**
 * Checks if a string is a valid date in YYYY-MM-DD format or can be parsed as a Date
 * @param str - The date string to validate
 * @returns true if the string is a valid date
 */
export const isValidDate = (str: string): boolean => {
  if (!str || str.trim() === '') return false;
  
  // Check for YYYY-MM-DD format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(str)) return false;
  
  const date = new Date(str);
  return !isNaN(date.getTime());
};

/**
 * Checks if date1 is after or equal to date2
 * @param d1 - First date string (YYYY-MM-DD format)
 * @param d2 - Second date string (YYYY-MM-DD format)
 * @returns true if d1 >= d2
 */
export const isAfterOrEqual = (d1: string, d2: string): boolean => {
  if (!d1 || !d2) return false;
  return new Date(d1) >= new Date(d2);
};

/**
 * Formats a date string into a friendly format
 * @param dateStr - Date string in YYYY-MM-DD format
 * @returns Formatted date string like "Oct 27, 2025"
 */
export const formatFriendly = (dateStr: string): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';
  
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

