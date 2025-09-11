"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  BellIcon,
  ChevronDownIcon,
  HomeIcon,
  BookOpenIcon,
  ChartBarIcon,
  UsersIcon,
  WalletIcon,
  ChatBubbleLeftIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  QueueListIcon,
  CalendarDaysIcon,
  CurrencyDollarIcon,
  XMarkIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline';

export type UserRole = 'student' | 'faculty' | 'admin';

export interface HeaderProps {
  user: {
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
  };
  notifications?: number;
  onLogout: () => void;
}

export default function Header(props: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    props.onLogout?.();
  };

  const getDashboardLink = () => {
    switch (props.user?.role) {
      case 'admin':
        return '/admin';
      case 'faculty':
        return '/faculty';
      case 'student':
      default:
        return '/student';
    }
  };

  const getNavigationItems = () => {
    const baseItems = [
      { name: 'Home', href: '/', icon: HomeIcon },
      { name: 'Dashboard', href: '/dashboard', icon: ChartBarIcon },
      { name: 'Chat', href: '/chat', icon: ChatBubbleLeftIcon },
      { name: 'Suggestion', href: '/suggestion', icon: DocumentTextIcon },
    ];

    switch (props.user?.role) {
      case 'admin':
        return [
          ...baseItems,
          { name: 'Students', href: '/admin/students', icon: UsersIcon },
          { name: 'Faculty', href: '/admin/faculty', icon: UsersIcon },
          { name: 'Courses', href: '/admin/courses', icon: BookOpenIcon },
          { name: 'Departments', href: '/admin/departments', icon: QueueListIcon },
          { name: 'Accounts', href: '/admin/accounts', icon: WalletIcon },
          { name: 'Reports', href: '/admin/reports', icon: ChartBarIcon },
        ];
      case 'faculty':
        return [
          ...baseItems,
          { name: 'My Courses', href: '/faculty/courses', icon: BookOpenIcon },
          { name: 'Students', href: '/faculty/students', icon: UsersIcon },
          { name: 'Schedule', href: '/faculty/schedule', icon: CalendarDaysIcon },
          { name: 'Grade Book', href: '/faculty/grades', icon: ChartBarIcon },
        ];
      case 'student':
      default:
        return [
          ...baseItems,
          { name: 'My Courses', href: '/student/courses', icon: BookOpenIcon },
          { name: 'Schedule', href: '/student/schedule', icon: CalendarDaysIcon },
          { name: 'Fees', href: '/student/fees', icon: CurrencyDollarIcon },
          { name: 'Results', href: '/student/results', icon: ChartBarIcon },
        ];
    }
  };

  const profileMenuItems = [
    { name: 'Profile', href: '/profile', icon: () => null },
    { name: 'Settings', href: '/settings', icon: () => null },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/college-logo.svg"
                alt="College Logo"
                width={40}
                height={40}
                className="mr-3"
                priority
              />
              <span className="text-xl font-bold text-gray-900">College ERP</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {getNavigationItems().map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/messages" className="text-gray-700 hover:text-primary-600 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
              <ChatBubbleLeftIcon className="h-6 w-6" />
            </Link>

            <div className="relative">
              <button
                className="text-gray-700 hover:text-primary-600 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 relative"
                onClick={() => {}} // Placeholder for notification handler
              >
                <BellIcon className="h-6 w-6" />
                {props.notifications && props.notifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {props.notifications}
                  </span>
                )}
              </button>
            </div>

            <div className="hidden md:flex items-center space-x-3">
              <div className="relative">
                <button
                  className="flex items-center space-x-3 text-gray-700 hover:text-primary-600 p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                >
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {props.user?.name?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                  <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">{props.user?.name}</p>
                      <p className="text-xs text-gray-500">{props.user?.email}</p>
                    </div>
                    {profileMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="md:hidden flex items-center">
              <button
                className="text-gray-700 hover:text-primary-600 p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <MobileNav
          user={props.user}
          getNavigationItems={getNavigationItems}
          getDashboardLink={getDashboardLink}
          profileMenuItems={profileMenuItems}
          onClose={() => setIsMobileMenuOpen(false)}
          onLogout={handleLogout}
          isProfileOpen={isProfileOpen}
          setIsProfileOpen={setIsProfileOpen}
        />
      )}
    </header>
  );
}

interface MobileNavProps {
  user: HeaderProps["user"];
  getNavigationItems: () => Array<{ name: string; href: string; icon: React.ComponentType<any> }>;
  getDashboardLink: () => string;
  profileMenuItems: Array<{ name: string; href: string; icon: () => null }>;
  onClose: () => void;
  onLogout: () => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (value: boolean) => void;
}

function MobileNav({
  user,
  getNavigationItems,
  getDashboardLink,
  profileMenuItems,
  onClose,
  onLogout,
  isProfileOpen,
  setIsProfileOpen,
}: MobileNavProps) {
  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 w-80 bg-white shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <Link href="/" className="flex items-center" onClick={onClose}>
            <Image
              src="/college-logo.svg"
              alt="College Logo"
              width={32}
              height={32}
              className="mr-2"
              priority
            />
            <span className="text-lg font-bold text-gray-900">College ERP</span>
          </Link>
          <button
            className="text-gray-700 hover:text-primary-600 p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
            onClick={onClose}
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="px-4 py-2 border-b border-gray-200">
          <button
            className="flex items-center w-full text-left p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white font-medium text-sm">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {isProfileOpen && (
            <div className="py-2">
              {profileMenuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200"
                  onClick={onClose}
                >
                  {item.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="block w-full text-left px-2 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

        <div className="px-4 py-4 space-y-2">
          {getNavigationItems().map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
              onClick={onClose}
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <Link
              href="/messages"
              className="flex-1 flex items-center justify-center p-3 text-gray-700 hover:text-primary-600 hover:bg-gray-100 rounded-md transition-colors duration-200"
              onClick={onClose}
            >
              <ChatBubbleLeftIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/notifications"
              className="flex-1 flex items-center justify-center p-3 text-gray-700 hover:text-primary-600 hover:bg-gray-100 rounded-md transition-colors duration-200 relative"
              onClick={onClose}
            >
              <BellIcon className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {props?.notifications || 0}
              </span>
            </Link>
            <Link
              href="/help"
              className="flex-1 flex items-center justify-center p-3 text-gray-700 hover:text-primary-600 hover:bg-gray-100 rounded-md transition-colors duration-200"
              onClick={onClose}
            >
              <DocumentTextIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/settings"
              className="flex-1 flex items-center justify-center p-3 text-gray-700 hover:text-primary-600 hover:bg-gray-100 rounded-md transition-colors duration-200"
              onClick={onClose}
            >
              <Cog6ToothIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}