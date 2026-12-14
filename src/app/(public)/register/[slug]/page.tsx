import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { DynamicPublicForm } from "@/components/forms/DynamicPublicForm";
import type { DynamicFormField } from "@/types/forms";

export default async function DynamicRegisterSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    notFound();
  }

  const { data: form } = await supabase
    .from("registration_forms")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!form) {
    notFound();
  }

  const { data: version } = await supabase
    .from("registration_form_versions")
    .select("fields_schema")
    .eq("id", form.active_version_id)
    .single();

  const fields = (version?.fields_schema as DynamicFormField[] | undefined) ?? [];

  return (
    <>
      <PageHeader
        eyebrow="Đăng ký tham gia"
        title={form.title}
        description={form.description}
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <DynamicPublicForm slug={slug} fields={fields} />
        </div>
      </section>
    </>
  );
}
