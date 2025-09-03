import { AuthLayout } from "@/features/auth/ui/auth-layout";
import { LoginForm } from "@/features/auth/ui/login-form";
import { CardFooter } from "@/shared/ui/kit/card";
import Link from "next/link";

export default function SignInPage() {
  return (
    <AuthLayout
      title="Sign in to Twitter"
      description="Enter your credentials to access your account"
      form={<LoginForm />}
      footerLayout={
        <CardFooter className="flex flex-col">
          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="signUp" className="p-0 text-blue-500">
              Sign up
            </Link>
          </p>
        </CardFooter>
      }
    />
  );
}
