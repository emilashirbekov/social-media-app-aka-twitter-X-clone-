"use client";

import React from "react";
import { AsyncBoundary } from "@/shared/providers";
import { TwitterItem } from "./twitter-item";
import { useIntersection } from "@/shared/lib/react/useIntersection";
import { useGetPosts } from "@/entities/post/model";

export const TwitterFeed = () => {
  const { posts, isLoading, error, hasNextPage, fetchNextPage } = useGetPosts();

  const cursorRef = useIntersection(() => {
    if (hasNextPage) fetchNextPage();
  });

  return (
    <AsyncBoundary
      isLoading={isLoading}
      error={error}
      loadingFallback={<div>Loading posts...</div>}
      errorFallback={(err) => {
        if (err instanceof Error) {
          return <div>Error: {err.message}</div>;
        }
        return <div>Unknown error</div>;
      }}
    >
      {!posts || posts.length === 0 ? (
        <div className="w-full">No posts available.</div>
      ) : (
        posts.map((tweet) => <TwitterItem key={tweet.id} tweet={tweet} />)
      )}
      <div className="flex gap-2 mt-2" ref={cursorRef}>
        {hasNextPage && <div>No data</div>}
      </div>
    </AsyncBoundary>
  );
};
