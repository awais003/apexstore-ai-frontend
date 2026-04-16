import camelcaseKeys from 'camelcase-keys';

/**
 * Transforms Django snake_case error objects into React camelCase
 * and flattens error arrays into single strings.
 */
export const transformApiErrors = (responseData) => {
  if (!responseData) return {};

  // 1. Convert all keys from snake_case to camelCase
  const camelized = camelcaseKeys(responseData, { deep: true });

  // 2. Flatten the error arrays (Django returns ["Error msg"])
  const flattened = {};
  for (const key in camelized) {
    const value = camelized[key];
    flattened[key] = Array.isArray(value) ? value[0] : value;
  }

  return flattened;
};