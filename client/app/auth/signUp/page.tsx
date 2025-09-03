import { AuthLayout } from "@/features/auth/ui/auth-layout";
import { RegisterForm } from "@/features/auth/ui/register-form";
import { CardFooter } from "@/shared/ui/kit/card";
import Link from "next/link";

export default function SignInPage() {
  return (
    <AuthLayout
      title="Create account"
      description="Enter your credentials to create your account"
      form={<RegisterForm />}
      footerLayout={
        <CardFooter className="flex flex-col">
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="signIn" className="p-0 text-blue-500">
              Sign in
            </Link>
          </p>
        </CardFooter>
      }
    />
  );
}
