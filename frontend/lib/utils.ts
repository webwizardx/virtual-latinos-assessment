import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const cleanObject = (obj: any): any => {
  const cleanedObject: any = {};

  for (const key in obj) {
    if (obj[key] && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
      cleanedObject[key] = cleanObject(obj[key]);
    } else if (obj[key] !== null && obj[key] !== undefined && obj[key] !== '') {
      cleanedObject[key] = obj[key];
    }
    if (Array.isArray(obj[key]) && !obj[key].length) {
      delete cleanedObject[key];
    }
  }

  return cleanedObject;
};

export const getURLSearchParamsByObject = (object: any): URLSearchParams => {
  object = { ...object };

  const searchParams = new URLSearchParams();

  Object.keys(object).forEach((key) => {
    if (Array.isArray(object[key])) {
      object[key].forEach((value: any) => {
        searchParams.append(`${key}[]`, value);
      });
    } else {
      const value = object[key] instanceof Date ? object[key].toISOString() : String(object[key]);

      searchParams.append(key, value);
    }
  });

  return searchParams;
};
