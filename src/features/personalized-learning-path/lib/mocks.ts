export const useAuthUser = () => {
  return {
    userId: "demo-user-123",
    isAuthenticated: true,
    // Add other user properties as needed for testing
  };
};

export const useExamSettings = () => {
  return {
    cefrLevel: "B2",
    examType: "GOETHE",
    // Add other exam settings as needed for testing
  };
};

export const useTheme = () => {
  return {
    theme: "light", // or "dark"
    toggleTheme: () => console.log("Theme toggled"),
    // Add other theme properties as needed for testing
  };
};


