import PersonalizedPath from "@/features/personalized-learning-path/components/PersonalizedPath";
import FeatureMenu from "@/components/FeatureMenu";
import { loadAndValidateFeatures } from "@/core/sdk/feature-registry";

// Define the current host version
const HOST_VERSION = "1.0.0"; // This should ideally come from package.json or a build config

export default async function DashboardPage() {
  const features = await loadAndValidateFeatures(HOST_VERSION);
  const menuItems = features.flatMap(feature => feature.routes.map(route => ({ path: route.path, title: route.title })));

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Welcome to your German Exam Prep Dashboard!
        </p>
      </div>

      <div className="relative z-[-1] flex place-items-center before:absolute before:h-[300px] before:w-full before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[""] after:absolute after:-z-20 after:h-[180px] after:w-full after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[""] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 sm:before:w-[480px] sm:after:w-[240px] sm:after:translate-x-1/2 lg:before:h-[360px]">
        {/* Placeholder for main content or other widgets */}
      </div>

      <div className="mb-32 grid text-center lg:mb-0 lg:w-full lg:max-w-5xl lg:grid-cols-4 lg:text-left">
        <div className="col-span-1">
          <h2 className="mb-3 text-2xl font-semibold">Features</h2>
          <FeatureMenu items={menuItems} />
        </div>
        <div className="col-span-3">
          <h2 className="mb-3 text-2xl font-semibold">Personalized Learning Path</h2>
          <PersonalizedPath />
        </div>
      </div>
    </main>
  );
}


