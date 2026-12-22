"use client";

import { useState, type FormEvent } from "react";
import { Megaphone, X } from "lucide-react";
import type { Message } from "@/components/admin/MessageBar";
import { ChoiceGroup, Field, fieldClass, focusFirstInvalid, withoutErrorsOf } from "@/components/forms/fields";
import { UrgentNoticeBox } from "@/components/layout/UrgentBanner";
import { Button } from "@/components/ui/Button";
import { cardClass, Eyebrow } from "@/components/ui/Section";
import { admin } from "@/content/admin";
import { ui } from "@/content/ui";
import { setUrgentNotice } from "@/lib/demoStore";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import type { LocalizedText, UrgentNotice } from "@/lib/types";

const texts = admin.urgent;
const locale = DEFAULT_LOCALE;
type Errors = { title?: LocalizedText; text?: LocalizedText };

export function UrgentPanel({
  published,
  onMessage,
}: {
  published: UrgentNotice | null;
  onMessage: (message: Message | null) => void;
}) {
  const [templateId, setTemplateId] = useState(texts.templates[0].id);
  const [notice, setNotice] = useState({ title: texts.templates[0].title, text: texts.templates[0].text });
  const [errors, setErrors] = useState<Errors>({});

  function update(change: Partial<typeof notice>) {
    setNotice((current) => ({ ...current, ...change }));
    setErrors((current) => withoutErrorsOf(current, change));
  }

  function chooseTemplate(id: string) {
    const template = texts.templates.find((item) => item.id === id);
    if (!template) return;
    setTemplateId(id);
    update({ title: template.title, text: template.text });
  }

  function report(saved: boolean, message: Message) {
    onMessage(saved ? message : { text: admin.saveFailed, failed: true });
  }

  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = notice.title.trim();
    const text = notice.text.trim();
    const found: Errors = {};
    if (!title) found.title = ui.form.required;
    if (!text) found.text = ui.form.required;
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(event.currentTarget);
      return;
    }
    report(setUrgentNotice({ title, text, publishedAt: Date.now() }), { text: texts.published, href: "/" });
  }

  return (
    <>
      <h2 className="text-2xl">{texts.title}</h2>
      <p className="mt-1 mb-4 text-text-muted">{texts.intro}</p>

      {published && (
        <section className={`${cardClass} mb-5 overflow-hidden`}>
          <h3 className="px-4 pt-4 pb-3 text-lg sm:px-5">{texts.liveTitle}</h3>
          <UrgentNoticeBox notice={published} locale={locale} />
          <div className="grid p-4 sm:flex sm:px-5">
            <Button variant="outline" onClick={() => report(setUrgentNotice(null), { text: texts.takenDown })}>
              <X aria-hidden="true" className="size-5" />
              {texts.takeDown}
            </Button>
          </div>
        </section>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_1fr]">
        <form noValidate onSubmit={publish} className={`${cardClass} min-w-0 p-4 sm:p-5`}>
          <ChoiceGroup
            legend={texts.template}
            className="grid gap-2 min-[440px]:grid-cols-2"
            value={templateId}
            onChange={chooseTemplate}
            choices={texts.templates.map(({ id, icon, title }) => ({ value: id, icon, label: title }))}
          />
          <Field label={texts.subject} required error={errors.title} locale={locale}>
            {(props) => (
              <input
                {...props}
                type="text"
                maxLength={60}
                value={notice.title}
                onChange={(event) => update({ title: event.target.value })}
                className={fieldClass}
              />
            )}
          </Field>
          <Field label={texts.text} required error={errors.text} locale={locale}>
            {(props) => (
              <textarea
                {...props}
                rows={5}
                maxLength={400}
                value={notice.text}
                onChange={(event) => update({ text: event.target.value })}
                className={fieldClass}
              />
            )}
          </Field>
          <Button type="submit" variant="danger" fullWidth>
            <Megaphone aria-hidden="true" className="size-5" />
            {published ? texts.replace : texts.publish}
          </Button>
        </form>
        <div className="min-w-0">
          <Eyebrow>{texts.preview}</Eyebrow>
          <p className="mb-3 text-sm text-text-muted">{texts.previewIntro}</p>
          <div className="overflow-hidden rounded-card shadow-sm">
            <UrgentNoticeBox
              notice={{ title: notice.title || texts.subject, text: notice.text || texts.emptyText }}
              locale={locale}
            />
          </div>
        </div>
      </div>
    </>
  );
}
