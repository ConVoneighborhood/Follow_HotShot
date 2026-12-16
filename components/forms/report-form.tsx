"use client";
import { useActionState } from "react";
import { reportContent, type FormState } from "@/app/actions";
import { btnCls, Field, inputCls, Notice } from "./ui";

export function ReportForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(reportContent, null);
  if (state?.ok) return <Notice state={state} />;
  return (
    <form action={action} className="space-y-4">
      <Field label="What are you reporting?">
        <select name="report_type" required defaultValue="" className={inputCls}>
          <option value="" disabled>Choose one</option>
          <option value="non_consensual">Non-consensual content (I or someone else didn&apos;t agree to this)</option>
          <option value="underage">Someone may be under 18</option>
          <option value="copyright">Copyright / DMCA</option>
          <option value="other">Something else</option>
        </select>
      </Field>
      <Field label="Link to the content (if you have it)"><input name="content_url" type="url" placeholder="https://" className={inputCls} /></Field>
      <Field label="What happened?"><textarea name="details" required minLength={10} rows={5} className={inputCls} /></Field>
      <Field label="Your email (optional, so we can follow up)"><input name="contact_email" type="email" autoComplete="email" className={inputCls} /></Field>
      <Notice state={state} />
      <button disabled={pending} className={btnCls}>{pending ? "Sending…" : "Send report"}</button>
    </form>
  );
}
