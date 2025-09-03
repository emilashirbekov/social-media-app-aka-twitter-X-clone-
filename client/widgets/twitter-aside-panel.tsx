import { Button } from "@/shared/ui/kit/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/kit/card";
import { Input } from "@/shared/ui/kit/input";
import { Search } from "lucide-react";

export function TwitterAsidePanel() {
  return (
    <div className="w-[340px] flex flex-col gap-5 py-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
        <Input type="text" placeholder="Search" className="pl-10 rounded-xl" />
      </div>
      <Card className="gap-3">
        <CardHeader>
          <CardTitle className="text-xl">Ending today!</CardTitle>
          <CardDescription>
            Get 30% off Premium and Premium+ Annual
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <CardAction>
            <Button>Claim offer</Button>
          </CardAction>
        </CardFooter>
      </Card>

      <Card className="gap-3">
        <CardHeader>
          <CardTitle className="text-xl">Who to Follow</CardTitle>
          <CardDescription>Recommendations</CardDescription>
        </CardHeader>
        <CardFooter>
          <CardAction>
            <Button variant="outline">Show more</Button>
          </CardAction>
        </CardFooter>
      </Card>

      <Card className="gap-3">
        <CardHeader>
          <CardTitle className="text-xl">What’s happening</CardTitle>
          <CardDescription>Recommendations</CardDescription>
        </CardHeader>
        <CardFooter>
          <CardAction>
            <Button variant="outline">Show more</Button>
          </CardAction>
        </CardFooter>
      </Card>
    </div>
  );
}
