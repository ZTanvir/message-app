import { useInfiniteQuery } from "@tanstack/react-query";
import friendsService from "../../services/friendsService";
import Spinner from "../../components/Spinner";
import React from "react";
import ErrorMessage from "../../components/ErrorMessage";
import People from "./Components/People";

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
      <h1 className="text-2xl">People you may know</h1>
      <div className="flex flex-col gap-2">
        {data?.pages.map((group, i) => (
          <React.Fragment key={i}>
            {group.friends.map((project) => (
              <People
                key={project.id}
                profileId={project.id}
                avatarImgUrl={project.profile.profileImgUrl}
                fname={project.profile.firstName}
                lname={project.profile.firstName}
              />
            ))}
          </React.Fragment>
        ))}
        <button
          className="self-center rounded-sm bg-orange-500 px-3 py-2 text-white hover:cursor-pointer disabled:bg-gray-400"
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetching}
        >
          {isFetchingNextPage ? (
            <span className="flex items-center gap-2">
              Loading more <Spinner />
            </span>
          ) : hasNextPage ? (
            "Load More"
          ) : (
            "Nothing more to load"
          )}
        </button>
      </div>
    </main>
  );
}
