import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "career_test_progress";

interface TestProgress {
  currentQuestion: number;
  answers: Record<number, number>;
  startTime: number;
  lastSaved: number;
}

export const useTestProgress = (totalQuestions: number) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [hasSavedProgress, setHasSavedProgress] = useState(false);

  // Load saved progress on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const progress: TestProgress = JSON.parse(saved);
        // Only restore if less than 24 hours old
        if (Date.now() - progress.lastSaved < 24 * 60 * 60 * 1000) {
          setCurrentQuestion(progress.currentQuestion);
          setAnswers(progress.answers);
          setStartTime(progress.startTime);
          setHasSavedProgress(true);
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  // Save progress whenever answers change
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      const progress: TestProgress = {
        currentQuestion,
        answers,
        startTime,
        lastSaved: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [currentQuestion, answers, startTime]);

  const updateAnswer = useCallback((questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentQuestion(index);
    }
  }, [totalQuestions]);

  const nextQuestion = useCallback(() => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  }, [currentQuestion, totalQuestions]);

  const previousQuestion = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  }, [currentQuestion]);

  const clearProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setCurrentQuestion(0);
    setAnswers({});
    setStartTime(Date.now());
    setHasSavedProgress(false);
  }, []);

  const getProgress = useCallback(() => {
    return (Object.keys(answers).length / totalQuestions) * 100;
  }, [answers, totalQuestions]);

  const isComplete = useCallback(() => {
    return Object.keys(answers).length === totalQuestions;
  }, [answers, totalQuestions]);

  return {
    currentQuestion,
    answers,
    startTime,
    hasSavedProgress,
    updateAnswer,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    clearProgress,
    getProgress,
    isComplete,
  };
};
