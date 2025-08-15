import React, { Suspense, lazy } from 'react';

interface FeatureMountProps {
  featureName: string;
  componentPath: string; // e.g., '@/features/my-feature/components/MainComponent'
  fallback?: React.ReactNode; // Optional fallback for Suspense
}

const FeatureMount: React.FC<FeatureMountProps> = ({ featureName, componentPath, fallback = <div>Loading {featureName}...</div> }) => {
  // Dynamically import the component. This assumes the componentPath is resolvable
  // by Next.js/Webpack aliases (e.g., '@/features/my-feature/components/MainComponent')
  const LazyComponent = lazy(() => import(componentPath));

  return (
    <Suspense fallback={fallback}>
      <LazyComponent />
    </Suspense>
  );
};

export default FeatureMount;


