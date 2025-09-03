import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/kit/card";
import { Feather } from "lucide-react";

interface AuthLayoutProps {
    title:string
    description:string
    form:React.ReactNode
    footerLayout: React.ReactNode;
}

export function AuthLayout(props:AuthLayoutProps) {
    const { title, description, form, footerLayout } = props;
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-muted/40">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex aspect-square size-10 items-center justify-center rounded-full bg-blue-500 text-white">
              <Feather className="size-5" />
            </div>
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent>{form}</CardContent>
        {footerLayout}
      </Card>
    </div>
  );
}
