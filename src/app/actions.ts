"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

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

  const zapierWebhookUrl = process.env.ZAPIER_WEBHOOK_URL;

  if (!zapierWebhookUrl) {
    console.error("Zapier Webhook URL is not configured.");
    return { error: "An unexpected server error occurred. Please try again later." };
  }

  try {
    const response = await fetch(zapierWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: validatedFields.data.email }),
    });

    if (!response.ok) {
      console.error("Zapier webhook response was not ok.", { status: response.status, statusText: response.statusText});
      throw new Error("Failed to subscribe to the waitlist.");
    }
    
    // We can still revalidate the path if you want to keep the waitlist page as a log
    revalidatePath("/waitlist");
    return { success: "You’re officially on the Aether waitlist. We’ll reach out with early access to our upcoming Horizon Studio cohort and updates from the Aether community." };
  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
