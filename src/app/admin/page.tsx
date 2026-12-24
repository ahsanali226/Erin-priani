"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Pencil,
  ArrowLeft,
  RefreshCw,
  FolderKanban,
  Briefcase,
  FileText,
  MessageSquare,
  Mail,
} from "lucide-react";

type Tab =
  | "projects"
  | "experiences"
  | "blog_posts"
  | "testimonials"
  | "contact_messages";

interface CmsData {
  projects: Array<{
    id: string;
    title: string;
    category: string;
    description: string;
    image_url: string;
  }>;
  experiences: Array<{
    id: string;
    company: string;
    period: string;
    role: string;
    description: string;
  }>;
  blog_posts: Array<{
    id: string;
    title: string;
    category: string;
    author: string;
    published_date: string;
    image_url: string;
  }>;
  testimonials: Array<{
    id: string;
    name: string;
    role: string;
    rating: string;
    quote: string;
  }>;
  contact_messages: Array<{
    id: string;
    email: string;
    type: string;
    created_at: string;
  }>;
}

const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: "projects", label: "Projects", icon: <FolderKanban className="w-4 h-4" /> },
  { key: "experiences", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
  { key: "blog_posts", label: "Blog Posts", icon: <FileText className="w-4 h-4" /> },
  { key: "testimonials", label: "Testimonials", icon: <MessageSquare className="w-4 h-4" /> },
  { key: "contact_messages", label: "Messages", icon: <Mail className="w-4 h-4" /> },
];

export default function AdminCmsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");
  const [data, setData] = useState<CmsData>({
    projects: [],
    experiences: [],
    blog_posts: [],
    testimonials: [],
    contact_messages: [],
  });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Product Design");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [company, setCompany] = useState("");
  const [period, setPeriod] = useState("");
  const [role, setRole] = useState("");
  const [author, setAuthor] = useState("Erin");
  const [publishedDate, setPublishedDate] = useState("");

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/cms");
      const json = await res.json();
      if (res.ok) {
        setData(json);
      } else {
        setStatus(json.error || "Failed to load CMS data");
      }
    } catch {
      setStatus("Network error loading CMS");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("");

    let payload: Record<string, unknown> = {};
    if (activeTab === "projects") {
      payload = {
        title,
        category,
        description,
        ...(imageUrl ? { image_url: imageUrl } : {}),
      };
    } else if (activeTab === "experiences") {
      payload = { company, period, role, description };
    } else if (activeTab === "blog_posts") {
      payload = {
        title,
        category,
        author: author || "Erin",
        published_date: publishedDate || new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        description,
        ...(imageUrl ? { image_url: imageUrl } : {}),
      };
    } else if (activeTab === "testimonials") {
      payload = { name: title, role, quote: description };
    }

    const res = await fetch("/api/cms", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        editingId
          ? { table: activeTab, id: editingId, payload }
          : { table: activeTab, payload }
      ),
    });

    const json = await res.json();
    if (res.ok) {
      setEditingId(null);
      setTitle("");
      setDescription("");
      setImageUrl("");
      setCompany("");
      setPeriod("");
      setRole("");
      setAuthor("Erin");
      setPublishedDate("");
      setStatus(editingId ? "Updated in Supabase!" : "Saved to Supabase!");
      fetchAll();
    } else {
      setStatus(json.error || "Error saving item");
    }
  };

  const handleEdit = (item: Record<string, string>) => {
    setEditingId(item.id);
    setTitle(item.title || item.name || "");
    setCategory(item.category || "Product Design");
    setDescription(item.description || item.quote || "");
    setImageUrl(item.image_url || "");
    setCompany(item.company || "");
    setPeriod(item.period || "");
    setRole(item.role || "");
    setAuthor(item.author || "Erin");
    setPublishedDate(item.published_date || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (table: Tab, id: string) => {
    const res = await fetch(`/api/cms?table=${table}&id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setStatus("Deleted.");
      fetchAll();
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
      {/* Top Bar */}
      <header className="bg-[#171717] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#fd853a] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
          <span className="text-white/30">|</span>
          <h1 className="text-lg font-bold tracking-tight">
            Erin <span className="text-[#fd853a]">CMS</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={fetchAll}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#fd853a] text-sm transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-10">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? "bg-[#fd853a] text-white"
                  : "bg-white border border-[#e4e7ec] text-[#344054] hover:border-[#fd853a]"
              }`}
            >
              {tab.icon}
              {tab.label}
              <span className="ml-1 text-xs opacity-80">
                ({data[tab.key]?.length ?? 0})
              </span>
            </button>
          ))}
        </div>

        {status && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-white border border-[#fd853a]/40 text-sm text-[#171717]">
            {status}
          </div>
        )}

        {/* Create Form (for content tabs) */}
        {activeTab !== "contact_messages" && (
          <form
            onSubmit={handleCreate}
            className="mb-10 bg-white rounded-3xl border border-[#e4e7ec] p-6 shadow-sm space-y-4"
          >
            <h2 className="text-lg font-semibold text-[#171717] flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#fd853a]" />
              Add New{" "}
              {tabs.find((t) => t.key === activeTab)?.label.replace(/s$/, "")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeTab === "experiences" ? (
                <>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company (e.g. Cinestox, Mumbai)"
                    className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                  />
                  <input
                    required
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="Period (e.g. Sep 2023 - Present)"
                    className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                  />
                  <input
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Role (e.g. Lead UX Designer)"
                    className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                  />
                </>
              ) : (
                <>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={
                      activeTab === "testimonials" ? "Client Name" : "Title"
                    }
                    className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                  />
                  {activeTab === "testimonials" ? (
                    <input
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Client Role (e.g. Product Manager)"
                      className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                    />
                  ) : activeTab === "projects" || activeTab === "blog_posts" ? (
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      aria-label="Category"
                      className="px-4 py-3 rounded-xl border border-[#e4e7ec] bg-white outline-none focus:border-[#fd853a]"
                    >
                      <option value="Landing Page">Landing Page</option>
                      <option value="Product Design">Product Design</option>
                      <option value="UI/ UX Design">UI/ UX Design</option>
                      <option value="App Design">App Design</option>
                      <option value="Web Design">Web Design</option>
                      <option value="Animation">Animation</option>
                      <option value="Glassmorphism">Glassmorphism</option>
                      <option value="Cards">Cards</option>
                    </select>
                  ) : (
                    <input
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="Category"
                      className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                    />
                  )}
                </>
              )}
            </div>

            {activeTab === "blog_posts" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Author Name (e.g. Erin)"
                  className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                />
                <input
                  value={publishedDate}
                  onChange={(e) => setPublishedDate(e.target.value)}
                  placeholder="Date (e.g. 25 Dec, 2026)"
                  className="px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
                />
              </div>
            )}

            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                activeTab === "testimonials" ? "Client Quote" : "Description"
              }
              className="w-full px-4 py-3 rounded-xl border border-[#e4e7ec] outline-none focus:border-[#fd853a]"
            />

            {(activeTab === "projects" || activeTab === "blog_posts") && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#fd853a] bg-[#fff4ec] text-[#171717] text-sm font-medium cursor-pointer hover:bg-[#ffe8d6] transition-colors">
                  <span>
                    {uploading
                      ? "Uploading..."
                      : activeTab === "blog_posts"
                      ? "Upload Blog Image"
                      : "Upload Project Image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setUploading(true);
                      const fd = new FormData();
                      fd.append("file", file);
                      try {
                        const res = await fetch("/api/upload", {
                          method: "POST",
                          body: fd,
                        });
                        const json = await res.json();
                        if (res.ok && json.url) {
                          setImageUrl(json.url);
                          setStatus("Image uploaded!");
                        } else {
                          setStatus(json.error || "Image upload failed");
                        }
                      } catch {
                        setStatus("Image upload failed");
                      } finally {
                        setUploading(false);
                      }
                    }}
                  />
                </label>
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="h-14 w-20 object-cover rounded-lg border border-[#e4e7ec]"
                  />
                )}
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={uploading}
                className="bg-[#fd853a] hover:bg-[#e8732a] disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                {editingId ? "Update Item" : "Save to Supabase"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTitle("");
                    setDescription("");
                    setImageUrl("");
                    setCompany("");
                    setPeriod("");
                    setRole("");
                  }}
                  className="px-5 py-3 rounded-full border border-[#e4e7ec] text-[#344054] hover:bg-[#f2f4f7] text-sm font-medium cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}

        {/* List */}
        <div className="space-y-3">
          {data[activeTab]?.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#e4e7ec] p-8 text-center text-[#667085]">
              No items yet. Add one above or run{" "}
              <code className="text-[#fd853a]">supabase/schema.sql</code> in
              your Supabase SQL Editor.
            </div>
          ) : (
            data[activeTab].map((item: Record<string, string>) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#e4e7ec] p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-semibold text-[#171717]">
                    {item.title || item.company || item.name || item.email}
                  </h3>
                  <p className="text-sm text-[#667085] mt-0.5">
                    {item.category ||
                      item.role ||
                      item.type ||
                      item.published_date}
                    {item.period ? ` • ${item.period}` : ""}
                  </p>
                  {(item.description || item.quote) && (
                    <p className="text-sm text-[#4d4d4d] mt-1">
                      {item.description || item.quote}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {activeTab !== "contact_messages" && (
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      aria-label="Edit item"
                      className="p-2.5 rounded-full text-[#344054] hover:bg-[#fff4ec] hover:text-[#fd853a] transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(activeTab, item.id)}
                    aria-label="Delete item"
                    className="p-2.5 rounded-full text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
