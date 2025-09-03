import { Button } from "@/shared/ui/kit/button";
import { MessageCircle } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/shared/ui/kit/input";
import { LoadingSpinner } from "@/shared/ui/kit/Loader";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/kit/dialog";
import { useCreateComment } from "@/entities/post/model";

interface CreateComment {
  content: string;
  imageUrl?: string;
}

export const CreateTwitterComment = ({ postId }: { postId: string }) => {
  const { register, handleSubmit, reset } = useForm<CreateComment>();
  const { createComment, isLoading } = useCreateComment();

  const onSubmit = (data: CreateComment) => {
    createComment(data, postId);
    reset();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10"
        >
          <MessageCircle className="h-4 w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent aria-describedby={undefined} className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>Add Comment</DialogTitle>
          </DialogHeader>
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
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <div className="flex justify-end">
              <Button
                type="submit"
                className="cursor-pointer bg-blue-500 hover:bg-blue-600"
              >
                Comment
                {isLoading && <LoadingSpinner />}
              </Button>
            </div>{" "}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
