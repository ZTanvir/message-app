import ProfileImg from "../../../components/ProfileImg";
import { supabaseBucketUrl } from "../../../constants";
import { Link } from "react-router";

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
      <button className="rounded-sm bg-orange-400 px-3 py-2 text-white transition-colors duration-200 hover:cursor-pointer hover:bg-orange-500">
        Add Friend
      </button>
    </section>
  );
}
