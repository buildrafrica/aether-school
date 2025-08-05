"use server";

import { z } from "zod";

const emailSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type State = {
  error?: string;
  success?: string;
};

export async function joinWaitlistAction(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = emailSchema.safeParse({
    email: formData.get("email"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.email?.[0],
    };
  }

  const { email } = validatedFields.data;
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const serverPrefix = process.env.MAILCHIMP_SERVER_PREFIX;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;

  if (!apiKey || !serverPrefix || !audienceId) {
    console.error("Mailchimp API credentials are not set.");
    return { error: "An unexpected error occurred. Please try again later." };
  }

  const data = {
    email_address: email,
    status: "subscribed",
  };

  try {
    const response = await fetch(
      `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${audienceId}/members`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `apikey ${apiKey}`,
        },
        body: JSON.stringify(data),
      }
    );

    if (response.ok) {
        return { success: "You’re officially on the Aether waitlist. We’ll reach out with early access to our upcoming Horizon Studio cohort and updates from the Aether community." };
    } else {
        const errorData = await response.json();
        if (errorData.title === 'Member Exists') {
             return { success: "You’re already on the waitlist! We’ll be in touch soon." };
        }
        console.error("Mailchimp API Error:", errorData);
        return { error: "Failed to subscribe. Please try again." };
    }

  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
