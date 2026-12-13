import { Camera, Check, LoaderCircle, UserRound } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { updateMyProfile } from "../../api/me.api";
import { uploadAvatar } from "../../api/uploads.api";
import { useAuth } from "../../hooks/useAuth";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";
import { translations } from "../../i18n";

function SettingsPage() {
  const { user, updateUser } = useAuth();
  const { language } = useLanguage();
  const t = translations[language].settings;

  useDocumentTitle(t.docTitle);

  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [photo, setPhoto] = useState(user?.profile_image ?? "");

  const [isUploading, setIsUploading] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    setName(user?.name ?? "");
    setBio(user?.bio ?? "");
    setPhoto(user?.profile_image ?? "");
  }, [user?.name, user?.bio, user?.profile_image]);

  if (!user) return null;

  const handlePhotoChange = async (file: File | undefined) => {
    if (!file) return;

    setIsUploading(true);
    setProfileError("");

    try {
      const url = await uploadAvatar(file);
      setPhoto(url);
    } catch {
      setProfileError(t.uploadFailed);
    } finally {
      setIsUploading(false);

      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setProfileError(t.nameRequired);
      setProfileMessage("");

      return;
    }

    setIsSavingProfile(true);
    setProfileError("");
    setProfileMessage("");

    try {
      const updated = await updateMyProfile({
        name: trimmedName,
        bio: bio.trim(),
        profile_image: photo.trim(),
      });

      updateUser(updated);
      setProfileMessage(t.profileSaved);
    } catch (error) {
      setProfileError(
        error instanceof Error && error.message
          ? error.message
          : t.genericError,
      );
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword) {
      setPasswordError(t.currentPasswordRequired);

      return;
    }

    if (newPassword.length < 8) {
      setPasswordError(t.newPasswordShort);

      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError(t.passwordsDiffer);

      return;
    }

    setIsSavingPassword(true);

    try {
      await updateMyProfile({ currentPassword, newPassword });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordMessage(t.passwordSaved);
    } catch (error) {
      setPasswordError(
        error instanceof Error && error.message
          ? error.message
          : t.genericError,
      );
    } finally {
      setIsSavingPassword(false);
    }
  };

  const inputClass =
    "w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-stone-700 dark:bg-stone-950 dark:text-white dark:focus:border-orange-500";
  const labelClass =
    "mb-2.5 block text-sm font-semibold text-stone-800 dark:text-stone-200";
  const cardClass =
    "rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-8";

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-stone-50 dark:bg-stone-950">
      <div className="page-container py-10 sm:py-14">
        <div className="mb-10">
          <span className="inline-flex rounded-full bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-700 dark:text-orange-400">
            {t.signedInAs}: {user.email}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-4xl">
            {t.title}
          </h1>

          <p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">
            {t.subtitle}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className={cardClass}>
            <h2 className="text-lg font-bold text-stone-950 dark:text-white">
              {t.profileTitle}
            </h2>

            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
              {t.profileSubtitle}
            </p>

            <form className="mt-6 space-y-5" onSubmit={handleProfileSubmit}>
              <div>
                <span className={labelClass}>{t.photo}</span>

                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-500/10 text-orange-600 dark:bg-orange-400/10 dark:text-orange-400">
                    {photo ? (
                      <img
                        src={photo}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound size={30} strokeWidth={2} />
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="sr-only"
                      id="settings-photo"
                      onChange={(event) =>
                        void handlePhotoChange(event.target.files?.[0])
                      }
                    />

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        disabled={isUploading}
                        className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-orange-700 disabled:opacity-60 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
                      >
                        {isUploading ? (
                          <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                          <Camera size={16} />
                        )}
                        {isUploading ? t.uploading : t.uploadPhoto}
                      </button>

                      {photo && (
                        <button
                          type="button"
                          onClick={() => setPhoto("")}
                          className="rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-500 transition hover:text-red-600 dark:text-stone-400 dark:hover:text-red-400"
                        >
                          {t.removePhoto}
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {t.photoHint}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="settings-name" className={labelClass}>
                  {t.name}
                </label>

                <input
                  id="settings-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t.namePlaceholder}
                  autoComplete="name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="settings-bio" className={labelClass}>
                  {t.bio}
                </label>

                <textarea
                  id="settings-bio"
                  value={bio}
                  onChange={(event) => setBio(event.target.value)}
                  placeholder={t.bioPlaceholder}
                  rows={4}
                  maxLength={500}
                  className={`${inputClass} resize-none`}
                />

                <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                  {t.bioHint}
                </p>
              </div>

              {profileError && (
                <p
                  role="alert"
                  className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
                >
                  {profileError}
                </p>
              )}

              {profileMessage && (
                <p
                  role="status"
                  className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300"
                >
                  <Check size={16} />
                  {profileMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSavingProfile}
                className="inline-flex items-center gap-2 rounded-2xl bg-orange-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-800 disabled:opacity-70"
              >
                {isSavingProfile && (
                  <LoaderCircle size={16} className="animate-spin" />
                )}
                {isSavingProfile ? t.savingProfile : t.saveProfile}
              </button>
            </form>
          </section>

          <section className={cardClass}>
            <h2 className="text-lg font-bold text-stone-950 dark:text-white">
              {t.passwordTitle}
            </h2>

            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
              {t.passwordSubtitle}
            </p>

            <form className="mt-6 space-y-5" onSubmit={handlePasswordSubmit}>
              <div>
                <label htmlFor="settings-current" className={labelClass}>
                  {t.currentPassword}
                </label>

                <input
                  id="settings-current"
                  type="password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  placeholder={t.currentPasswordPlaceholder}
                  autoComplete="current-password"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="settings-new" className={labelClass}>
                  {t.newPassword}
                </label>

                <input
                  id="settings-new"
                  type="password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder={t.newPasswordPlaceholder}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="settings-confirm" className={labelClass}>
                  {t.confirmPassword}
                </label>

                <input
                  id="settings-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder={t.confirmPasswordPlaceholder}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>

              {passwordError && (
                <p
                  role="alert"
                  className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
                >
                  {passwordError}
                </p>
              )}

              {passwordMessage && (
                <p
                  role="status"
                  className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300"
                >
                  <Check size={16} />
                  {passwordMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSavingPassword}
                className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 px-6 py-3 text-sm font-bold text-stone-800 transition hover:border-orange-400 hover:text-orange-700 disabled:opacity-70 dark:border-stone-700 dark:text-stone-100 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
              >
                {isSavingPassword && (
                  <LoaderCircle size={16} className="animate-spin" />
                )}
                {isSavingPassword ? t.savingPassword : t.savePassword}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

export default SettingsPage;
