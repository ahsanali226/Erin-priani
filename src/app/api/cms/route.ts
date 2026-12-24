import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

const ALLOWED_TABLES = new Set([
  "projects",
  "experiences",
  "blog_posts",
  "testimonials",
  "contact_messages",
]);

export async function GET(req: NextRequest) {
  try {
    const table = req.nextUrl.searchParams.get("table");
    const supabase = getSupabaseAdmin();

    if (table) {
      if (!ALLOWED_TABLES.has(table)) {
        return NextResponse.json({ error: "Invalid table" }, { status: 400 });
      }
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("created_at", { ascending: false });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ data });
    }

    const [projects, experiences, blogPosts, testimonials, messages] =
      await Promise.all([
        supabase.from("projects").select("*").order("created_at", { ascending: false }),
        supabase.from("experiences").select("*").order("sort_order", { ascending: true }),
        supabase.from("blog_posts").select("*").order("created_at", { ascending: false }),
        supabase.from("testimonials").select("*").order("created_at", { ascending: false }),
        supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
      ]);

    return NextResponse.json({
      projects: projects.data ?? [],
      experiences: experiences.data ?? [],
      blog_posts: blogPosts.data ?? [],
      testimonials: testimonials.data ?? [],
      contact_messages: messages.data ?? [],
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { table, payload } = body;

    if (!ALLOWED_TABLES.has(table) || !payload) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from(table)
      .insert(payload)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { table, id, payload } = body;

    if (!ALLOWED_TABLES.has(table) || !id || !payload) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from(table)
      .update(payload)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const table = req.nextUrl.searchParams.get("table");
    const id = req.nextUrl.searchParams.get("id");

    if (!table || !id || !ALLOWED_TABLES.has(table)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from(table).delete().eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}
