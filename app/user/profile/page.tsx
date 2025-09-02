'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/user-provider'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { User } from 'lucide-react'

export default function Profile () {
  const { user, loading } = useAuth()
  const router = useRouter()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 animate-pulse">Loading profile...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="mb-4 text-gray-700">You are not logged in.</p>
        <button
          onClick={() => router.push('/login')}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Go to Login
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
        {/* Avatar */}
        <div className="flex justify-center mb-4">
          <Avatar className="h-20 w-20">
            <AvatarImage
              src={user?.avatar_url}
              alt={user?.fullName || 'User'}
              className="object-cover"
            />
            <AvatarFallback>
              <User className="h-10 w-10 text-gray-500" />
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Name + Email */}
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {user.fullName || 'Anonymous'}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">{user.email}</p>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-700 my-6"></div>

        {/* User Info */}
        <div className="space-y-3 text-left">
          <div className="flex justify-between">
            <span className="font-medium text-gray-700 dark:text-gray-300">User ID</span>
            <span className="text-gray-900 dark:text-gray-100">{user.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-700 dark:text-gray-300">Full Name</span>
            <span className="text-gray-900 dark:text-gray-100">{user.fullName}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-700 dark:text-gray-300">Email</span>
            <span className="text-gray-900 dark:text-gray-100">{user.email}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
