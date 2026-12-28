import { useParams } from "react-router";
import Card from "./components/Card";
import { CameraIcon } from "@heroicons/react/24/outline";
import ProfileImg from "../../components/ProfileImg";
import { useQuery } from "@tanstack/react-query";
import profileService from "../../services/profileService";
import Spinner from "../../components/Spinner";
import ErrorMessage from "../../components/ErrorMessage";
import { useRef } from "react";
import type { DialogHandle } from "../../types/types";
import { cn } from "../../utils/schemas/cn";
import Modal from "../../components/Modal";
import PhotoEditContainer from "./components/PhotoEdit";
import Profession from "./components/Profession";
import AboutMe from "./components/AboutMe";
import { supabaseBucketUrl } from "../../constants";
import { useAuthContext } from "../../hooks/contextConsume";
import Friends from "./components/Friends";

export default function ProfilePage() {
  const { userId } = useParams();
  const { isPending, isError, data, refetch, error } = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => profileService.getProfile(userId!),
    enabled: !!userId,
    retry: 1,
  });
  const coverPhotoDialog = useRef<DialogHandle>(null);
  const profilePhotoDialog = useRef<DialogHandle>(null);
  const { user } = useAuthContext();
  const isUserProfile = user?.id === userId;

  if (isPending) {
    return <Spinner classname="w-15 h-15 border-4 fixed inset-0 m-auto" />;
  }
  if (isError) {
    return <ErrorMessage message={error.message} refetch={refetch} />;
  }

  const coverImgUrl = data.user.coverImgUrl
    ? `${supabaseBucketUrl}/${data.user.coverImgUrl}`
    : null;
  const profileImgUrl = data.user.profileImgUrl
    ? `${supabaseBucketUrl}/${data.user.profileImgUrl}`
    : null;

  const handleOpenCoverPhotoDialog = () => {
    coverPhotoDialog.current?.openModal();
  };
  const handleOnChangeCoverPhoto = () => {
    coverPhotoDialog.current?.closeModal();
  };

  const handleOpenProfilePhotoDialog = () => {
    profilePhotoDialog.current?.openModal();
  };
  const handleOnChangeProfilePhotoDialog = () => {
    profilePhotoDialog.current?.closeModal();
  };

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex justify-between bg-white p-6 text-xl shadow-sm">
        <span className="">My Messaging Profile</span>
        <div className="capitalize">{data.user.firstName}</div>
      </header>
      <main className="grid flex-1 auto-rows-auto grid-rows-[max-content] gap-y-4 bg-gray-200/50 p-4 lg:grid-cols-[3fr_1fr] lg:gap-x-4">
        {/* profile and about me */}
        <div className="space-y-4">
          {/* profile */}
          {/* profile cover image */}
          <Card className="relative flex h-150 flex-col overflow-hidden p-0">
            <div
              style={
                data.user.coverImgUrl
                  ? {
                      backgroundImage: `url(${coverImgUrl})`,
                    }
                  : undefined
              }
              className={cn(
                "relative flex-1",
                data.user.coverImgUrl
                  ? "bg-cover bg-center bg-no-repeat"
                  : "bg-linear-to-b from-slate-50 via-gray-100 to-gray-300",
              )}
            >
              {isUserProfile && (
                <button
                  onClick={handleOpenCoverPhotoDialog}
                  className="absolute top-5 right-5 flex items-center gap-x-2 rounded-lg bg-gray-400 p-2 text-white transition-colors duration-300 hover:cursor-pointer hover:bg-gray-400/50"
                >
                  <CameraIcon className="h-5 w-5" />
                  <span>Edit cover image</span>
                </button>
              )}
            </div>
            {/* Profession */}
            <Profession isEditable={isUserProfile} profile={data?.user} />
            {/* profile image */}
            <div className="absolute top-1/2 left-1/2 -translate-1/2 md:left-25 md:-translate-y-1/2">
              <div className="overflow-hidden rounded-full bg-white p-1">
                <ProfileImg imageUrl={profileImgUrl} className="rounded-full" />
              </div>
              {isUserProfile && (
                <button
                  onClick={handleOpenProfilePhotoDialog}
                  className="absolute right-0 bottom-0 cursor-pointer rounded-full bg-gray-200 p-2 transition-colors duration-300 hover:bg-gray-300/80"
                >
                  <CameraIcon className="h-8 w-8" />
                </button>
              )}
            </div>
          </Card>
          {/* about me */}
          <Card className="flex flex-col justify-between">
            <AboutMe isEditable={isUserProfile} about={data.user.about} />
          </Card>
        </div>

        {/* similar profile */}
        {isUserProfile && (
          <div className="">
            <Card>
              <h3>Friends</h3>
              <Friends />
              {/* profiles */}
            </Card>
          </div>
        )}
      </main>
      <Modal title="Edit cover photo." ref={coverPhotoDialog}>
        <PhotoEditContainer
          onChangePhoto={handleOnChangeCoverPhoto}
          imageUrl={coverImgUrl || null}
          apiEndPath="uploadCoverImg"
          fileName="coverImg"
        />
      </Modal>
      <Modal title="Edit profile photo." ref={profilePhotoDialog}>
        <PhotoEditContainer
          onChangePhoto={handleOnChangeProfilePhotoDialog}
          imageUrl={profileImgUrl || null}
          apiEndPath="uploadProfileImg"
          fileName="profileImg"
        />
      </Modal>
    </div>
  );
}
