import { useState } from "react";
import clsx from "clsx";

type FriendsTab = "sent" | "receive" | "friends";

export default function Friends() {
  const [friendsTab, setFriendsTab] = useState<FriendsTab | null>(null);
  return (
    <section className="py-1">
      <div className="flex flex-col gap-2 rounded-lg py-2 sm:flex-row">
        <button
          className={clsx(
            "cursor-pointer border-b-2 px-2 py-3",
            friendsTab === "sent"
              ? "border-b-gray-400"
              : "border-b-transparent",
          )}
          onClick={() => setFriendsTab("sent")}
        >
          Sent request
        </button>
        <button
          className={clsx(
            "cursor-pointer border-b-2 px-2 py-3",
            friendsTab === "receive"
              ? "border-b-gray-400"
              : "border-b-transparent",
          )}
          onClick={() => setFriendsTab("receive")}
        >
          Receive request
        </button>
        <button
          className={clsx(
            "cursor-pointer border-b-2 px-2 py-3",
            friendsTab === "friends"
              ? "border-b-gray-400"
              : "border-b-transparent",
          )}
          onClick={() => setFriendsTab("friends")}
        >
          Friends
        </button>
      </div>
      <div>
        {friendsTab === "sent" && <div>Sent</div>}
        {friendsTab === "receive" && <div>Receive</div>}
        {friendsTab === "friends" && <div>Friends</div>}
      </div>
    </section>
  );
}
