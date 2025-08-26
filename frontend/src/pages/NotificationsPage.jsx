import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { acceptFriendRequest, getFriendRequests } from '../lib/api';
import { BellIcon, ClockIcon, MessageSquareIcon, UserCheckIcon } from 'lucide-react';
import NoNotificationsFound from '../components/NoNotificationsFound';

const NotificationsPage = () => {

    const queryClient = useQueryClient();
    const { data: friendRequests, isLoading } = useQuery({
        queryKey: ['friendRequests'],
        queryFn: getFriendRequests,
    })
    console.log("friendRequests", friendRequests)

    const { mutate: acceptRequestMutation, isPending } = useMutation({
        mutationFn: acceptFriendRequest,
        onSuccess: (() => {
            queryClient.invalidateQueries({ queryKey: ['friendRequests'] });
            queryClient.invalidateQueries({ queryKey: ['friends'] });
        })
    })
    const incomingRequests = friendRequests?.incomingReqs || [];
    const acceptedRequests = friendRequests?.acceptedReqs || [];
    console.log("friendRequests", friendRequests)
    console.log("incomingRequests", incomingRequests)
    console.log("acceptedRequests", acceptedRequests)
    return (
        <div className="p-4 sm:p-6 lg:p-8">

            <div className='container mx-auto max-w-4xl space-y-6'>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">Notifications</h1>
                <div>
                    {isLoading ? (<>
                        <div className='flex justify-center py-12'>
                            <span className='loading loading-spinner loading-lg'>
                            </span>
                        </div>
                    </>
                    ) : (
                        <>
                            {incomingRequests.length > 0 && (
                                <section>
                                    <h2 className='text-xl font-semibold mb-4 flex items-center gap-2'>
                                        <UserCheckIcon className='h-5 w-5 text-primary' />
                                        Friends Request
                                        <span className='badge badge-primary ml-2'>{incomingRequests.length}</span>
                                    </h2>
                                    <div>
                                        {incomingRequests.map((req) => (
                                            <div
                                                key={req._id}
                                                className='card'
                                            >
                                                <div className='card-body p-4'>
                                                    <div className='flex items-center justify-between'>
                                                        <div className='flex items-center gap-4 '>
                                                            <div className='avatar h-14 w-14 rounded-full bg-base-300'>
                                                                <img src={req.sender.profilePic} />
                                                            </div>
                                                            <div>
                                                                <h3>{req.sender.fullName}</h3>
                                                                <div className='flex flex-wrap gap-2 mt-1'>
                                                                    <span className="badge badge-secondary ">Native: {req.sender.nativeLanguage}</span>
                                                                    <span className="badge badge-outline ">Learning: {req.sender.learningLanguage}</span>
                                                                </div>


                                                            </div>
                                                        </div>

                                                        <button className='btn btn-primary btn-sm'
                                                            disabled={isPending}
                                                            onClick={() => acceptRequestMutation(req._id)}>
                                                            Accept
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* ACCEPTED REQS NOTIFICATONS */}
                            {acceptedRequests.length > 0 && (
                                <section>
                                    <h2 className="text-xl font-semibold flex items-center gap-2">
                                        <BellIcon className="h-5 w-5 text-success" />
                                        New Connections
                                    </h2>
                                    <div className='space-y-3'>
                                        {acceptedRequests.map((notification) => (
                                            <div
                                                key={notification._id}
                                                className='card mt-4'
                                            >
                                                <div className='card-body'>
                                                    <div className='flex items-start gap-4'>
                                                        <div className='avatar h-14 w-14 rounded-full bg-base-300'>
                                                            <img
                                                                src={notification.recipient.profilePic}
                                                                alt={notification.recipient.fullName}
                                                            />
                                                        </div>
                                                        <div className='flex-1'>
                                                            <h3 className="font-semibold">{notification.recipient.fullName}</h3>
                                                            <p className="text-sm my-1">{notification.recipient.fullName} accepted your friends request</p>
                                                            <p className="text-xs flex items-center opacity-70">
                                                                <ClockIcon className="h-3 w-3 mr-1" />
                                                                Recently
                                                            </p>
                                                        </div>
                                                        <div className="badge badge-success">
                                                            <MessageSquareIcon className="h-3 w-3 mr-1" />
                                                            New Friend
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                            {incomingRequests.length === 0 && acceptedRequests.length === 0 && (
                                <NoNotificationsFound />
                            )}


                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default NotificationsPage
