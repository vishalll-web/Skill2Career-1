import { useMemo } from "react";

interface Option {
  value: number;
  label: string;
}

/**
 * Fisher-Yates shuffle algorithm for randomizing arrays
 */
const shuffleArray = <T,>(array: T[], seed: number): T[] => {
  const shuffled = [...array];
  let random = seed;
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    // Simple seeded random number generator
    random = (random * 9301 + 49297) % 233280;
    const j = Math.floor((random / 233280) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
};

/**
 * Hook to get randomized options for a specific question
 * Uses question ID as seed to ensure consistent randomization per question
 */
export const useRandomizedOptions = (
  options: Option[],
  questionId: number
): Option[] => {
  return useMemo(() => {
    // Use question ID as seed for consistent randomization
    return shuffleArray(options, questionId);
  }, [options, questionId]);
};

/**
 * Get randomized options without React hook (for use in regular functions)
 */
export const getRandomizedOptions = (
  options: Option[],
  questionId: number
): Option[] => {
  return shuffleArray(options, questionId);
};
