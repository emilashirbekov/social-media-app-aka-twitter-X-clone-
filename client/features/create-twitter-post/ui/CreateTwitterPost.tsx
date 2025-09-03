"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/kit/avatar";
import { Button } from "@/shared/ui/kit/button";
import { Card } from "@/shared/ui/kit/card";
import { Input } from "@/shared/ui/kit/input";
import { useForm } from "react-hook-form";
import { LoadingSpinner } from "@/shared/ui/kit/Loader";
import { useCreatePost } from "@/entities/post/model";

interface CreateTweet {
  content: string;
  imageUrl?: string;
}

export function CreateTwitterPost() {
  const { register, handleSubmit, reset } = useForm<CreateTweet>();
  const { createPost, isLoading } = useCreatePost();

  const onSubmit = (data: CreateTweet) => {
    createPost(data);
    reset();
  };

  return (
    <Card className="p-4 mt-6 w-full">
      <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-4">
        <Avatar>
          <AvatarImage src={""} alt="User avatar" />
          <AvatarFallback>J</AvatarFallback>
        </Avatar>

        <div className="flex-1 space-y-3">
          <textarea
            {...register("content")}
            placeholder="What’s happening?"
            className="resize-none text-base outline-none focus:border-0"
          />
          <Input
            {...register("imageUrl")}
            placeholder="Optional image URL"
            className="text-sm outline-none focus:border-0"
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              className="cursor-pointer bg-blue-500 hover:bg-blue-600"
            >
              Tweet
              {isLoading && <LoadingSpinner />}
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
}
