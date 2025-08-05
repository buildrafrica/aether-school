"use server";

import { z } from "zod";
import { getAuth } from "firebase-admin/auth";
import { app } from "@/lib/firebase-admin";

const signupSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long." }),
});

type State = {
  error?: string;
  success?: string;
};

export async function signupAction(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = signupSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      error: errors.email?.[0] || errors.password?.[0],
    };
  }

  const { email, password } = validatedFields.data;

  try {
    await getAuth(app()).createUser({
      email,
      password,
    });

    return { success: "Account created successfully! Please login." };
  } catch (e: any) {
    if (e.code === 'auth/email-already-exists') {
      return { error: "An account with this email already exists." };
    }
    console.error(e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
