"use server";

import { z } from "zod";
import { addToWaitlist } from "@/lib/waitlist-store";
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

  try {
    addToWaitlist(validatedFields.data.email);
    revalidatePath("/waitlist");
    return { success: "Thank you! You've been added to the waitlist." };
  } catch (e) {
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
