"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { joinWaitlistAction } from "@/app/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Joining..." : "Join Waitlist"}
    </Button>
  );
}

export function WaitlistForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(joinWaitlistAction, {});
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Success",
        description: state.success,
      });
      formRef.current?.reset();
    }
    if (state.error) {
      toast({
        title: "Error",
        description: state.error,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={formAction} className="flex w-full max-w-md items-center space-x-2">
      <Input
        type="email"
        name="email"
        placeholder="Enter your email"
        required
        className="flex-1"
      />
      <SubmitButton />
    </form>
  );
}
