import { useMutation, useQueryClient } from "@tanstack/react-query";
import ProfileImg from "../../../components/ProfileImg";
import { supabaseBucketUrl } from "../../../constants";
import { Link } from "react-router";
import friendsService from "../../../services/friendsService";

type PeoplePros = {
  profileId: string;
  avatarImgUrl: string | null;
  fname: string | null;
  lname: string | null;
};
export default function People({
  profileId,
  avatarImgUrl,
  fname,
  lname,
}: PeoplePros) {
  const fullName = fname + " " + lname;
  const imageUrl = avatarImgUrl
    ? `${supabaseBucketUrl}/${avatarImgUrl}`
    : avatarImgUrl;
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (peopleId: string) => friendsService.addPeople(peopleId),
    onSuccess: (data) => {
      if (data.success) {
        const timer2s = 2000;
        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ["people-you-may-know"] });
        }, timer2s);
      }
    },
  });

  const handleSentFriendRequest = () => {
    mutation.mutate(profileId);
    queryClient.invalidateQueries({ queryKey: ["people-you-may-know"] });
  };
  return (
    <section className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <ProfileImg className="h-15 w-15 rounded-full" imageUrl={imageUrl} />
        <p>
          <Link
            className="text-orange-400 transition-colors duration-150 hover:text-orange-500 hover:underline"
            to={`/profile/${profileId}`}
          >
            {fullName}
          </Link>
        </p>
      </div>
      <button
        disabled={mutation.isSuccess}
        onClick={handleSentFriendRequest}
        className="rounded-sm bg-orange-400 px-3 py-2 text-white transition-colors duration-200 hover:cursor-pointer hover:bg-orange-500 disabled:bg-gray-300"
      >
        <span>
          {mutation.isPending
            ? "Sending request..."
            : mutation.isSuccess
              ? "Request sent"
              : "Sent request"}
        </span>
      </button>
    </section>
  );
}
