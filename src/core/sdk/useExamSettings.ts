import { useState, useEffect, useCallback } from 'react';
import { ExamType, ExamLevel } from '@prisma/client';

interface ExamSettings {
  examType: ExamType | null;
  examLevel: ExamLevel | null;
  setExamType: (type: ExamType | null) => void;
  setExamLevel: (level: ExamLevel | null) => void;
}

// This is a client-side hook. In a real application, these settings would be fetched from
// and persisted to the user's profile in the database. For now, we'll use local state
// and simulate persistence.

export function useExamSettings(): ExamSettings {
  const [examType, setExamTypeState] = useState<ExamType | null>(null);
  const [examLevel, setExamLevelState] = useState<ExamLevel | null>(null);

  // Simulate loading from user profile/localStorage on initial mount
  useEffect(() => {
    const storedExamType = localStorage.getItem("examType") as ExamType | null;
    const storedExamLevel = localStorage.getItem("examLevel") as ExamLevel | null;
    if (storedExamType) {
      setExamTypeState(storedExamType);
    }
    if (storedExamLevel) {
      setExamLevelState(storedExamLevel);
    }
  }, []);

  // Simulate saving to user profile/localStorage on change
  const setExamType = useCallback((type: ExamType | null) => {
    setExamTypeState(type);
    if (type) {
      localStorage.setItem("examType", type);
    } else {
      localStorage.removeItem("examType");
    }
    // In a real app, you'd also make an API call to update the user's profile
  }, []);

  const setExamLevel = useCallback((level: ExamLevel | null) => {
    setExamLevelState(level);
    if (level) {
      localStorage.setItem("examLevel", level);
    } else {
      localStorage.removeItem("examLevel");
    }
    // In a real app, you'd also make an API call to update the user's profile
  }, []);

  return {
    examType,
    examLevel,
    setExamType,
    setExamLevel,
  };
}


