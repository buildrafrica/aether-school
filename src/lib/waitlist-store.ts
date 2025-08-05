// This is a mock store. In a real application, you would use a database.
// This is now deprecated in favor of the Zapier integration.
export type WaitlistEntry = {
  email: string;
  submittedAt: Date;
};

// This is not safe for concurrent access. For demo purposes only.
const waitlist: WaitlistEntry[] = [];

export const addToWaitlist = (email: string): void => {
  // This is a no-op as we are now using Zapier.
  // We keep the function to avoid breaking imports, but you can remove it if it's not used elsewhere.
};

export const getWaitlist = (): WaitlistEntry[] => {
  // This will now always be empty as data is sent to Zapier.
  return [];
};
