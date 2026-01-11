"use client";

import { useState } from "react";
import { useAuth } from "@/providers/auth-provider";
import { useLogout } from "@/features/auth/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const { user } = useAuth();
  const { mutate: logout } = useLogout();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  const [profileData, setProfileData] = useState({
    fullName: user?.full_name || "",
    email: user?.email || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleProfileSave = () => {
    // TODO: Implement profile update API call
    console.log("Saving profile:", profileData);
    setIsEditingProfile(false);
  };

  const handlePasswordChange = () => {
    // TODO: Implement password change API call
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Şifreler eşleşmiyor!");
      return;
    }
    console.log("Changing password");
    setIsChangingPassword(false);
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Page Heading */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary-light dark:text-text-primary-dark">
          Settings
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-base font-normal">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Profile Section */}
      <div className="flex flex-col gap-6 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
              Profile Information
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal">
              Update your personal information
            </p>
          </div>
          {!isEditingProfile && (
            <Button
              onClick={() => setIsEditingProfile(true)}
              className="bg-background-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-white/5"
            >
              <span className="material-symbols-outlined text-lg mr-2">edit</span>
              <span className="truncate">Edit</span>
            </Button>
          )}
        </div>

        <div className="flex items-center gap-6 pb-6 border-b border-border-light dark:border-border-dark">
          <div className="bg-primary/20 flex items-center justify-center size-20 rounded-full">
            <span className="material-symbols-outlined text-primary text-4xl">
              person
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-text-primary-light dark:text-text-primary-dark text-lg font-semibold">
              {user?.full_name || "User"}
            </p>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal">
              {user?.email || "user@example.com"}
            </p>
          </div>
        </div>

        {isEditingProfile && (
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="fullName" className="text-text-primary-light dark:text-text-primary-dark text-sm">
                Full Name
              </Label>
              <Input
                id="fullName"
                value={profileData.fullName}
                onChange={(e) =>
                  setProfileData({ ...profileData, fullName: e.target.value })
                }
                placeholder="Enter your full name"
                className="h-10"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="text-text-primary-light dark:text-text-primary-dark text-sm">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                onChange={(e) =>
                  setProfileData({ ...profileData, email: e.target.value })
                }
                placeholder="Enter your email"
                className="h-10"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                onClick={() => {
                  setIsEditingProfile(false);
                  setProfileData({
                    fullName: user?.full_name || "",
                    email: user?.email || "",
                  });
                }}
                className="bg-background-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-white/5"
              >
                <span className="truncate">Cancel</span>
              </Button>
              <Button onClick={handleProfileSave} className="bg-primary text-white hover:bg-primary/90">
                <span className="truncate">Save Changes</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* General Settings */}
      <div className="flex flex-col gap-6 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
            General Settings
          </h2>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal">
            Customize your application preferences
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between p-4 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
                dark_mode
              </span>
              <div className="flex flex-col">
                <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium">
                  Dark Mode
                </p>
                <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs font-normal">
                  Switch between light and dark theme
                </p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                darkMode ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  darkMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Notifications Toggle */}
          <div className="flex items-center justify-between p-4 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
                notifications
              </span>
              <div className="flex flex-col">
                <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium">
                  Push Notifications
                </p>
                <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs font-normal">
                  Receive notifications in the application
                </p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Email Notifications Toggle */}
          <div className="flex items-center justify-between p-4 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
                mail
              </span>
              <div className="flex flex-col">
                <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium">
                  Email Notifications
                </p>
                <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs font-normal">
                  Receive email updates and notifications
                </p>
              </div>
            </div>
            <button
              onClick={() => setEmailNotifications(!emailNotifications)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                emailNotifications ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  emailNotifications ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="flex flex-col gap-6 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
              Security
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal">
              Manage your password and security settings
            </p>
          </div>
          {!isChangingPassword && (
            <Button
              onClick={() => setIsChangingPassword(true)}
              className="bg-background-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-white/5"
            >
              <span className="material-symbols-outlined text-lg mr-2">lock</span>
              <span className="truncate">Change Password</span>
            </Button>
          )}
        </div>

        {isChangingPassword && (
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="currentPassword" className="text-text-primary-light dark:text-text-primary-dark text-sm">
                Current Password
              </Label>
              <Input
                id="currentPassword"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    currentPassword: e.target.value,
                  })
                }
                placeholder="Enter current password"
                className="h-10"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="newPassword" className="text-text-primary-light dark:text-text-primary-dark text-sm">
                New Password
              </Label>
              <Input
                id="newPassword"
                type="password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
                placeholder="Enter new password"
                className="h-10"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="confirmPassword" className="text-text-primary-light dark:text-text-primary-dark text-sm">
                Confirm New Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="Confirm new password"
                className="h-10"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                onClick={() => {
                  setIsChangingPassword(false);
                  setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                  });
                }}
                className="bg-background-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-white/5"
              >
                <span className="truncate">Cancel</span>
              </Button>
              <Button
                onClick={handlePasswordChange}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <span className="truncate">Update Password</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div className="flex flex-col gap-6 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-red-200 dark:border-red-900/50 shadow-sm">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold text-red-600 dark:text-red-400">
            Danger Zone
          </h2>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal">
            Irreversible and destructive actions
          </p>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10">
          <div className="flex flex-col">
            <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium">
              Sign Out
            </p>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs font-normal">
              Sign out of your account
            </p>
          </div>
          <Button
            onClick={() => logout()}
            className="bg-red-500 hover:bg-red-600 text-white h-9 px-3 text-sm w-auto min-w-0"
          >
            <span className="material-symbols-outlined text-sm mr-1.5">logout</span>
            <span className="truncate">Sign Out</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

