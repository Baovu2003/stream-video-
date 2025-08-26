import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
    getOutgoingFriendReqs,
    getRecommendedUsers,
    getUserFriends,
    sendFriendRequest,
} from "../lib/api";
import { CheckCircleIcon, Locate, MapPinIcon, UserIcon, UserPlusIcon } from "lucide-react";
import { Link } from "react-router";
import NoFriendsFound from "../components/NoFriendsFound";
import FriendCard, { getLanguageFlag } from "../components/FriendCard";
import { capitialize } from "../lib/utils";

export default function HomePage() {
    const queryClient = useQueryClient();
    //  Lưu trữ danh sách ID của các yêu cầu kết bạn đã gửi đi (dạng Set).
    const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());

    const { data: friends = [], isLoading: loadingFriends } = useQuery({
        queryKey: ["friends"],
        queryFn: getUserFriends,
    });
    const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
        queryKey: ["users"],
        queryFn: getRecommendedUsers,
    });

    // outgoingFriendReqs: Lấy danh sách các yêu cầu kết bạn đã gửi đi
    const { data: outgoingFriendReqs } = useQuery({
        queryKey: ["outgoingFriendReqs"],
        queryFn: getOutgoingFriendReqs,
    });

    const { mutate: sendRequestMutation, isPending } = useMutation({
        mutationFn: sendFriendRequest,
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] }),
    });
    useEffect(() => {
        const outgoingIds = new Set();
        if (outgoingFriendReqs && outgoingFriendReqs.length > 0) {
            outgoingFriendReqs.forEach((req) => {
                console.log("Outgoing friend request :", req);
                console.log("Outgoing friend request ID:", req._id);
                outgoingIds.add(req.recipient._id);

            });
            setOutgoingRequestsIds(outgoingIds);
        }
    }, [outgoingFriendReqs]);

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className=" container space-y-10 mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Your friends
                    </h2>
                    <Link className="btn btn-outline btn-sm">
                        <UserIcon className="mr-2 size-4" />
                        Friend Requests
                    </Link>
                </div>

                {loadingFriends ? (
                    <div className="flex justify-center py-12">
                        <span className="loading loading-spinner loading-lg" />
                    </div>
                ) : friends.length === 0 ? (
                    <div>
                        <NoFriendsFound />
                    </div>
                ) : (
                    <div>
                        {friends.map((friend) => (
                            <FriendCard key={friend.id} friend={friend} />
                        ))}
                    </div>
                )}

                <section>
                    <div className="mb-6 sm:mb-8">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                    Meet new learners{" "}
                                </h2>
                                <p className="opacity-70">Discover perfect language</p>
                            </div>
                        </div>
                    </div>
                    {loadingUsers ? (
                        <div className="flex justify-center py-12">
                            <span className="loading loading-spinner loading-lg" />
                        </div>
                    ) : recommendedUsers.length === 0 ? (
                        <div className="card bg-base-200 p-6 text-center">
                            <h3 className="font-semibold text-lg mb-2">
                                No recommendations available
                            </h3>
                            <p className="text-base-content opacity-70">
                                Check back later for new language partners!
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {recommendedUsers.map((user) => {
                                const hasRequestBeenSent = outgoingRequestsIds.has(user._id);
                                console.log("outgoingRequestsIds", outgoingRequestsIds)
                                console.log("User ID:", user._id);
                                console.log("hasRequestBeenSent", hasRequestBeenSent);
                                return (
                                    <div
                                        key={user._id}
                                        className="card bg-base-200">
                                        <div className="card-body p-5 space-y-4">
                                            <div className="flex items-center gap-3">
                                                <div className="avatar size-16 rounded-full">
                                                    <img src={user.profilePic} alt={user.fullName} />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-lg mt-2">
                                                        {user.fullName}
                                                    </h3>
                                                    {user.location && (
                                                        <div className="flex items-center text-xs opacity-70 mt-1">
                                                            <MapPinIcon className="size-3 mr-1" />
                                                            {user.location}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            {/* {Language with flag} */}
                                            <div className="flex flex-wrap gap-1.5">
                                                <span className="badge badge-secondary">
                                                    {getLanguageFlag(user.nativeLanguage)}
                                                    Native: {capitialize(user.nativeLanguage)}
                                                </span>
                                                <span className="badge badge-outline">
                                                    {getLanguageFlag(user.learningLanguage)}
                                                    Learning: {capitialize(user.learningLanguage)}
                                                </span>
                                            </div>
                                            <p className="text-sm opacity-70 min-h-[20px]">
                                                {user.bio && user.bio.trim() ? (
                                                    <>
                                                        <span className="font-semibold">About Me:</span> {user.bio}
                                                    </>
                                                ) : (
                                                    <span className="italic text-gray-400">No bio provided</span>
                                                )}
                                            </p>


                                            <button
                                                className={`btn w-full mt-2 rounded-full  ${hasRequestBeenSent ? "btn-disabled" : "bg-green-500 hover:bg-green-600 text-white"}`}
                                                onClick={() => sendRequestMutation(user._id)}
                                                disabled={hasRequestBeenSent || isPending}
                                            >
                                                {hasRequestBeenSent ? (<>
                                                    <CheckCircleIcon className="size-4 mr-2" />
                                                    Request sent
                                                </>) : (<>
                                                    <UserPlusIcon className="size-4 mr-2" />
                                                    Send Friend Request
                                                </>)}

                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
