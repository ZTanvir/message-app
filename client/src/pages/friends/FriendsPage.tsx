import { useInfiniteQuery } from "@tanstack/react-query";
import friendsService from "../../services/friendsService";
import Spinner from "../../components/Spinner";
import React from "react";
import ErrorMessage from "../../components/ErrorMessage";

export default function FriendsPage() {
  const {
    data,
    error,
    fetchNextPage,
    refetch,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["people-you-may-know"],
    queryFn: friendsService.getPeopleYouMayKnow,
    initialPageParam: "",
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  });
  if (status === "pending") {
    return (
      <main className="flex h-full flex-1 items-center justify-center">
        <Spinner classname="w-10 h-10" />
      </main>
    );
  }
  if (error) {
    return (
      <main className="flex h-full flex-1 items-center justify-center">
        <ErrorMessage message={error.message} refetch={refetch} />
      </main>
    );
  }

  return (
    <main>
      {data?.pages.map((group, i) => (
        <React.Fragment key={i}>
          {group.friends.map((project) => (
            <p key={project.id}>{project.email}</p>
          ))}
        </React.Fragment>
      ))}
      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetching}
      >
        {isFetchingNextPage
          ? "Loading more..."
          : hasNextPage
            ? "Load More"
            : "Nothing more to load"}
      </button>
    </main>
  );
}
