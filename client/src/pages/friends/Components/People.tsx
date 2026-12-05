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
    <section>
      <Link to={`/profile/${profileId}`} className="flex justify-between">
        <div className="flex items-center gap-2">
          <ProfileImg className="h-15 w-15 rounded-full" imageUrl={imageUrl} />
          <p>{fullName}</p>
        </div>
        <button>Add Friend</button>
      </Link>
    </section>
  );
}
