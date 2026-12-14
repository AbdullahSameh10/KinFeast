import { Check, FolderPlus, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import {
  addRecipeToCollection,
  createCollection,
  getMyCollections,
  getRecipeMemberships,
  removeRecipeFromCollection,
  type Collection,
} from "../../api/collections.api";
import { useLanguage } from "../../hooks/useLanguage";
import { translations } from "../../i18n";

interface SaveToCollectionButtonProps {
  recipeId: string;
}

export function SaveToCollectionButton({ recipeId }: SaveToCollectionButtonProps) {
  const { language } = useLanguage();
  const t = translations[language].collections;

  const [isOpen, setIsOpen] = useState(false);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [memberships, setMemberships] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [newName, setNewName] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setIsLoading(true);

    try {
      const [mine, current] = await Promise.all([
        getMyCollections(),
        getRecipeMemberships(recipeId),
      ]);
      setCollections(mine);
      setMemberships(current.map((entry) => String(entry.id)));
    } catch {
      setNotice("");
    } finally {
      setIsLoading(false);
    }
  }, [recipeId]);

  useEffect(() => {
    if (!isOpen) return;
    void load();
  }, [isOpen, load]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const toggle = async (collection: Collection) => {
    const inCollection = memberships.includes(String(collection.id));

    setIsBusy(true);
    setNotice("");

    try {
      if (inCollection) {
        await removeRecipeFromCollection(collection.id, recipeId);
        setMemberships((current) =>
          current.filter((id) => id !== String(collection.id)),
        );
        setCollections((current) =>
          current.map((entry) =>
            entry.id === collection.id
              ? {
                  ...entry,
                  recipe_count: Math.max((entry.recipe_count ?? 1) - 1, 0),
                }
              : entry,
          ),
        );
        setNotice(t.removeFrom(collection.name));
      } else {
        await addRecipeToCollection(collection.id, recipeId);
        setMemberships((current) => [...current, String(collection.id)]);
        setCollections((current) =>
          current.map((entry) =>
            entry.id === collection.id
              ? { ...entry, recipe_count: (entry.recipe_count ?? 0) + 1 }
              : entry,
          ),
        );
        setNotice(t.savedTo(collection.name));
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : t.error);
    } finally {
      setIsBusy(false);
    }
  };

  const createAndSave = async () => {
    if (!newName.trim()) return;

    setIsBusy(true);
    setNotice("");

    try {
      const created = await createCollection({ name: newName.trim() });
      await addRecipeToCollection(created.id, recipeId);
      setCollections((current) => [created, ...current]);
      setMemberships((current) => [...current, String(created.id)]);
      setNewName("");
      setNotice(t.savedTo(created.name));
    } catch (error) {
      setNotice(error instanceof Error ? error.message : t.error);
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
      >
        <FolderPlus size={18} strokeWidth={2} />
        {t.saveToCollection}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/40 p-0 sm:items-center sm:p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.saveDialogTitle}
            className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-stone-900 sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white">
                {t.saveDialogTitle}
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.close}
                className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800"
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            {isLoading ? (
              <p className="mt-6 text-sm text-stone-500 dark:text-stone-400">{t.loading}</p>
            ) : (
              <>
                {collections.length === 0 ? (
                  <p className="mt-4 text-sm text-stone-600 dark:text-stone-400">
                    {t.saveDialogEmpty}
                  </p>
                ) : (
                  <ul className="mt-4 space-y-2">
                    {collections.map((collection) => {
                      const saved = memberships.includes(String(collection.id));

                      return (
                        <li key={collection.id}>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void toggle(collection)}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-sm transition-colors ${
                              saved
                                ? "border-orange-300 bg-orange-50 text-orange-800 dark:border-orange-500/40 dark:bg-orange-500/10 dark:text-orange-300"
                                : "border-stone-200 text-stone-800 hover:border-stone-300 dark:border-stone-700 dark:text-stone-100"
                            }`}
                          >
                            <span className="min-w-0">
                              <span className="block truncate font-semibold">
                                {collection.name}
                              </span>
                              <span className="text-xs opacity-80">
                                {t.recipesCount(collection.recipe_count ?? 0)}
                              </span>
                            </span>

                            {saved && <Check size={18} strokeWidth={2} />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="mt-5 border-t border-stone-200 pt-4 dark:border-stone-800">
                  <label
                    htmlFor="new-collection-name"
                    className="block text-sm font-medium text-stone-700 dark:text-stone-200"
                  >
                    {t.nameLabel}
                  </label>

                  <div className="mt-2 flex gap-2">
                    <input
                      id="new-collection-name"
                      value={newName}
                      onChange={(event) => setNewName(event.target.value)}
                      maxLength={60}
                      placeholder={t.namePlaceholder}
                      className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-orange-400 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => void createAndSave()}
                      disabled={isBusy || !newName.trim()}
                      className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-60"
                    >
                      {isBusy ? t.saving : t.createAndSave}
                    </button>
                  </div>
                </div>
              </>
            )}

            {notice && (
              <p className="mt-4 rounded-xl bg-stone-100 px-3 py-2 text-xs text-stone-700 dark:bg-stone-800 dark:text-stone-200">
                {notice}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
