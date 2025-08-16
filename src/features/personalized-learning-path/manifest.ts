export const manifest = {
  name: "personalized-learning-path",
  version: "0.1.0",
  hostVersionRange: "^1.0.0",
  routes: [{
    path: "/features/personalized-learning-path",
    title: "Personalized Learning Path"
  }],
  featureFlag: "FEATURE_PERSONALIZED_LEARNING_PATH_ENABLED",
  capabilities: ["data-analysis", "recommendation", "tts", "download"],
  supportedExams: ["GOETHE", "TELC"],
  supportedLevels: ["A1", "A2", "B1", "B2", "C1", "C2"],
};


