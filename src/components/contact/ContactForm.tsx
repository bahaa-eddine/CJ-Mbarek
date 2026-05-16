"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { useTranslations, useLocale } from "next-intl";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Minimum 2 caractères"),
  email: z.email("Email invalide"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Minimum 3 caractères"),
  message: z.string().min(10, "Minimum 10 caractères"),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const isAr = locale === "ar";
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 1500));
      console.log("Form data:", data);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const fieldClass = cn(
    "w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 bg-white outline-none",
    "focus:ring-2 focus:ring-navy-500/20 focus:border-navy-400",
    "placeholder:text-slate-300"
  );
  const errorClass = "border-red-300 focus:border-red-400 focus:ring-red-200";
  const normalClass = "border-slate-200 hover:border-slate-300";

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-7 sm:p-9">
      <h2 className={`text-xl font-bold text-navy-900 mb-6 gold-line ${isAr ? "text-right" : "text-left"}`}>
        {isAr ? "أرسل رسالة" : "Envoyer un message"}
      </h2>

      {status === "success" && (
        <div className={`flex items-start gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6 text-sm ${isAr ? "flex-row-reverse text-right" : ""}`} role="alert">
          <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t("success")}</span>
        </div>
      )}

      {status === "error" && (
        <div className={`flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm ${isAr ? "flex-row-reverse text-right" : ""}`} role="alert">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t("error")}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4" dir={isAr ? "rtl" : "ltr"}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-xs font-semibold text-slate-600 mb-1.5">{t("name")} *</label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder={isAr ? "محمد أمثال" : "Jean Dupont"}
              className={cn(fieldClass, errors.name ? errorClass : normalClass)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && <p id="name-error" className="text-red-500 text-xs mt-1" role="alert">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-600 mb-1.5">{t("email")} *</label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="email@exemple.com"
              className={cn(fieldClass, errors.email ? errorClass : normalClass)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && <p id="email-error" className="text-red-500 text-xs mt-1" role="alert">{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-slate-600 mb-1.5">{t("phone")}</label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder="+212 6XX XXX XXX"
            className={cn(fieldClass, normalClass)}
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-xs font-semibold text-slate-600 mb-1.5">{t("subject")} *</label>
          <input
            id="subject"
            type="text"
            {...register("subject")}
            placeholder={isAr ? "موضوع رسالتكم" : "Objet de votre message"}
            className={cn(fieldClass, errors.subject ? errorClass : normalClass)}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
          {errors.subject && <p id="subject-error" className="text-red-500 text-xs mt-1" role="alert">{errors.subject.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-slate-600 mb-1.5">{t("message")} *</label>
          <textarea
            id="message"
            rows={5}
            {...register("message")}
            placeholder={isAr ? "اكتب رسالتكم هنا..." : "Écrivez votre message ici..."}
            className={cn(fieldClass, "resize-none", errors.message ? errorClass : normalClass)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && <p id="message-error" className="text-red-500 text-xs mt-1" role="alert">{errors.message.message}</p>}
        </div>

        {/* Honeypot anti-spam */}
        <div className="hidden" aria-hidden="true">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="flex items-center justify-center gap-2 w-full bg-navy-700 hover:bg-navy-800 disabled:opacity-60 text-white font-bold py-4 rounded-xl transition-all duration-200 text-sm shadow-md hover:shadow-lg"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{t("sending")}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{t("send")}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
