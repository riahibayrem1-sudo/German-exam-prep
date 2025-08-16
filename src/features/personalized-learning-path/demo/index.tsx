import PersonalizedPath from "../components/PersonalizedPath";
import React from "react";

const PersonalizedPathDemoPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center py-12">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">Personalized Learning Path Demo</h1>
        <p className="text-center mb-8 text-gray-600 dark:text-gray-300">This page demonstrates the Personalized Learning Path plugin functionality.</p>
        <PersonalizedPath />
        <div className="mt-8 text-center">
          <button
            onClick={() => alert("Generate Audio functionality would be triggered here!")}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-lg"
          >
            Generate Audio
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedPathDemoPage;


