import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthUser, useExamSettings, useTheme } from '../lib/mocks'; // Using mock hooks

interface RecommendationItem {
  module: string;
  activityId: string;
  title: string;
  url: string;
  estMinutes: number;
  tags: string[];
}

interface Recommendation {
  id: string;
  reason: string;
  items: RecommendationItem[];
}

interface UserProgressSnapshot {
  id: string;
  userId: string;
  day: string;
  activityCount: number;
  avgScore: number;
  topWeaknesses: string[];
  skills: Record<string, number>;
}

const PersonalizedPath: React.FC = () => {
  const { userId } = useAuthUser();
  const { theme } = useTheme();
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [progressSnapshots, setProgressSnapshots] = useState<UserProgressSnapshot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendation = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/personalized-learning-path/recommendations/next?userId=${userId}`);
      if (!res.ok) {
        if (res.status === 404) {
          setRecommendation(null);
        } else {
          throw new Error(`Error: ${res.statusText}`);
        }
      } else {
        const data = await res.json();
        setRecommendation(data);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgressSnapshots = async () => {
    try {
      const res = await fetch(`/api/personalized-learning-path/progress/snapshots?userId=${userId}&days=30`);
      if (!res.ok) {
        throw new Error(`Error: ${res.statusText}`);
      }
      const data = await res.json();
      setProgressSnapshots(data);
    } catch (err: any) {
      console.error("Error fetching progress snapshots:", err);
    }
  };

  useEffect(() => {
    fetchRecommendation();
    fetchProgressSnapshots();
  }, [userId]);

  const handleGenerateNewPlan = async () => {
    // This would trigger a recompute on the backend
    // For now, just refetching the recommendation
    await fetchRecommendation();
  };

  const themeClasses = theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900';
  const surfaceClasses = theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50';
  const goldAccent = 'text-yellow-500'; // Using a generic gold for now

  if (loading) return <div className={`p-6 ${themeClasses}`}>Loading personalized path...</div>;
  if (error) return <div className={`p-6 text-red-500 ${themeClasses}`}>Error: {error}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`p-6 rounded-lg shadow-lg ${themeClasses}`}
    >
      <h2 className={`text-2xl font-bold mb-4 ${goldAccent}`}>Dein nächster Schritt</h2>

      {recommendation ? (
        <div className="mb-6">
          <p className="text-lg mb-2">{recommendation.reason}</p>
          <ul className="space-y-3">
            {recommendation.items.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`p-4 rounded-md flex justify-between items-center ${surfaceClasses}`}
              >
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.estMinutes} min | {item.tags.join(', ')}</p>
                </div>
                <div className="flex space-x-2">
                  <a href={item.url} className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors">Start</a>
                  {/* Add download button logic here if item has a downloadable resource */}
                </div>
              </motion.li>
            ))}
          </ul>
          <button
            onClick={handleGenerateNewPlan}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Generate another plan
          </button>
        </div>
      ) : (
        <p>No recommendations available at the moment. Keep practicing!</p>
      )}

      <h2 className={`text-2xl font-bold mb-4 ${goldAccent}`}>Your Progress</h2>
      {/* Placeholder for skill trend chart and tag cloud */}
      <div className={`p-4 rounded-md h-64 flex items-center justify-center ${surfaceClasses}`}>
        <p>Progress chart and tag cloud will go here.</p>
      </div>
    </motion.div>
  );
};

export default PersonalizedPath;


