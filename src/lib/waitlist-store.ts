// This is a mock store. In a real application, you would use a database.
export type WaitlistEntry = {
  email: string;
  submittedAt: Date;
};

// This is not safe for concurrent access. For demo purposes only.
const waitlist: WaitlistEntry[] = [];

export const addToWaitlist = (email: string): void => {
  // Prevent duplicate emails
  if (!waitlist.some(entry => entry.email === email)) {
    waitlist.push({ email, submittedAt: new Date() });
  }
};

export const getWaitlist = (): WaitlistEntry[] => {
  return [...waitlist].sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
};
