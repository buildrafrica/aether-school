"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { addToWaitlist } from "@/lib/waitlist-store";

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

  try {
    await addToWaitlist(validatedFields.data.email);
    
    revalidatePath("/waitlist");
    return { success: "You’re officially on the Aether waitlist. We’ll reach out with early access to our upcoming Horizon Studio cohort and updates from the Aether community." };
  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
