import { useUpdateProfile } from "@/entities/user/model";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/kit/avatar";
import { Button } from "@/shared/ui/kit/button";
import { Mail, User, IdCard, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/kit/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/kit/form";
import { Input } from "@/shared/ui/kit/input";
import { AtSign } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { UpdateProfileForm, UpdateProfileSchema } from "../model/types";
import { zodResolver } from "@hookform/resolvers/zod";

interface UpdateUserModalProps {
  id: string | undefined;
  avatar: string | undefined;
  name: string | undefined;
}

export const UpdateUserModal = (props: UpdateUserModalProps) => {
  const { avatar, name, id } = props;
  const form = useForm<UpdateProfileForm>({
    resolver: zodResolver(UpdateProfileSchema),
  });

  const { isLoading, updateProfile, errorMessage } = useUpdateProfile();

  const onSubmit = form.handleSubmit((data) => updateProfile(id!, data));

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Profile</Button>
      </DialogTrigger>
      <Form {...form}>
        <form {...form} onSubmit={onSubmit} className="space-y-4">
          <DialogContent>
            <DialogHeader className="flex flex-row justify-between items-center mt-5">
              <DialogTitle>Edit profile</DialogTitle>
              <Button
                onClick={() => {
                  form.trigger();
                  if (form.formState.isValid) onSubmit();
                }}
                type="submit"
                variant={"outline"}
                disabled={isLoading}
              >
                {isLoading ? "Updating..." : "Update"}
              </Button>
            </DialogHeader>
            <Avatar className="h-32 w-32 border-4 border-background">
              <AvatarImage src={avatar} alt={name} />
              <AvatarFallback className="text-2xl">
                {name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="email">Email</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            placeholder="Enter your email"
                            className="pl-10"
                            disabled={isLoading}
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="username">Username</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="username"
                            placeholder="Enter your username"
                            className="pl-10"
                            disabled={isLoading}
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="name">Name</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <IdCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="name"
                            placeholder="Enter your name"
                            className="pl-10"
                            disabled={isLoading}
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="bio">Bio</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="bio"
                            placeholder="Enter your bio"
                            className="pl-10"
                            disabled={isLoading}
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="avatar"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="avatar">Avatar</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <AtSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="avatar"
                            placeholder="Enter your avatar"
                            className="pl-10"
                            disabled={isLoading}
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </DialogContent>
        </form>
      </Form>
      {errorMessage && (
        <p className="text-red-500 text-sm text-center mt-2">{errorMessage}</p>
      )}
    </Dialog>
  );
};
