"use client";

import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import { onCompleteUserRegistration } from "@afs/actions/auth";

export default function SSOCallback() {
  const router = useRouter();
  const { isLoaded, user } = useUser();

  useEffect(() => {
    const completeRegistration = async () => {
      console.log("User loaded:", user, "isLoaded:", isLoaded);
      if (isLoaded && user) {
        try {
          // Save user to the database
          await onCompleteUserRegistration(
            user.fullName || `${user.firstName} ${user.lastName}`,
            user.id,
            "owner" // this is hard coded for now
          );

          toast.success("Successfully signed in!");
          router.push("/dashboard");
        } catch (error) {
          console.error("Error completing registration:", error);
          toast.error("Failed to complete registration");
          router.push("/sign-in");
        }
      }
    };

    completeRegistration();
  }, [isLoaded, user, router]);

  setTimeout(() => {
    console.log("User loaded:", user, "isLoaded:", isLoaded);
  }, 10000);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold">Completing sign in...</h2>
        <p className="text-muted-foreground mt-2">Please wait a moment</p>
      </div>
    </div>
  );
}
