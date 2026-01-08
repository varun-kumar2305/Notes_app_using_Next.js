"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import NoteForm from "@/components/NoteForm";
import NotesList from "@/components/NotesList";
import Pagination from "@/components/Pagination";
import NoteSkeleton from "@/components/NoteSkeleton";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const isFirstLoad = useRef(true);

  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loadingNotes, setLoadingNotes] = useState(true);

  // ✅ Redirect UNAUTHENTICATED users (inside useEffect)
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // ✅ Fetch notes only when authenticated
  useEffect(() => {
    if (status === "authenticated") {
      fetchNotes(page);
    }
  }, [status, page]);

  useEffect(() => {
  if (!loadingNotes) {
    isFirstLoad.current = false;
  }
}, [loadingNotes]);


  const fetchNotes = async (pageNumber = page) => {
    setLoadingNotes(true);

    try {

      const res = await fetch(`/api/notes?page=${pageNumber}&limit=3`);
      const data = await res.json();

      if (Array.isArray(data.notes)) {
        setNotes(data.notes);
        setTotalPages(data.totalPages);
        setPage(data.page);
      } else {
        setNotes([]);
      }
    } finally {
      setLoadingNotes(false);
    }
  };


  const saveNote = async (data) => {
    const isEdit = Boolean(editing);

    const optimisticNote = {
      _id: editing?._id || crypto.randomUUID(),
      title: data.title,
      content: data.content,
      createdAt: new Date().toISOString(),
    };

    // 🔹 Optimistic UI update
    setNotes(prev =>
      isEdit
        ? prev.map(n => (n._id === editing._id ? optimisticNote : n))
        : [optimisticNote, ...prev]
    );

    setEditing(null);

    const toastId = toast.loading(
      isEdit ? "Updating note..." : "Saving note..."
    );

    try {
      const res = await fetch(
        isEdit ? `/api/notes/${editing._id}` : "/api/notes",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      if (!res.ok) throw new Error("Failed");

      toast.success(
        isEdit ? "Note updated" : "Note added",
        { id: toastId }
      );

      fetchNotes(); // sync with DB
    } catch (err) {
      toast.error("Action failed", { id: toastId });
      fetchNotes(); // rollback
    }
  };


  const deleteNote = async (id) => {
    const previousNotes = notes;

    // 🔹 Optimistic remove
    setNotes(prev => prev.filter(n => n._id !== id));

    const toastId = toast.loading("Deleting note...");

    try {
      const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();

      toast.success("Note deleted", { id: toastId });
    } catch {
      toast.error("Delete failed", { id: toastId });
      setNotes(previousNotes); // rollback
    }
  };



  // ✅ Safe render guards (AFTER hooks)
  if (status === "loading") {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (!session) {
    return null; // redirect already triggered
  }

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Notes</h1>

      {editing && (
        <p className="text-sm text-yellow-600 mb-6">
          Editing note…
        </p>
      )}

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-[3fr_1px_2fr] gap-6">

        {/* LEFT: Note Form (WIDER) */}
        <div className="md:sticky md:top-6 h-fit">
          <NoteForm onSave={saveNote} note={editing} />
        </div>

        {/* MIDDLE: Divider */}
        <div className="hidden md:block bg-gradient-to-b from-transparent via-gray-300 to-transparent w-px"></div>

        {/* RIGHT: Notes List (NARROWER) */}
        <div className="md:col-span-1 flex flex-col min-h-[380px] md:min-h-[420px]">

          {/* Notes List (takes available space) */}
          <div className="flex-1 mb-4 overflow-hidden">
            <AnimatePresence mode="wait">

              {loadingNotes ? (
                <NoteSkeleton key="skeleton" count={3} />
              ) : (
                <motion.div
                  key={page} // 🔴 animation triggers on page change
                  initial={
                    isFirstLoad.current
                    ? false
                    : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <NotesList
                    notes={notes}
                    onEdit={setEditing}
                    onDelete={deleteNote}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pagination (fixed at bottom) */}
          <div className=" border-t border-gray-100">
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>

        </div>
      </div>
    </main>
  );
}
