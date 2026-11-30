"use client";

import React, { useState } from "react";
import "./corporate-sample.css";

type Locale = "zh" | "en";
type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

interface DaySchedule {
  morning: boolean;
  afternoon: boolean;
  other: boolean;
  otherText: string;
}

const DAY_KEYS: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const INITIAL_SCHEDULE: Record<DayKey, DaySchedule> = {
  mon: { morning: false, afternoon: false, other: false, otherText: "" },
  tue: { morning: false, afternoon: false, other: false, otherText: "" },
  wed: { morning: false, afternoon: false, other: false, otherText: "" },
  thu: { morning: false, afternoon: false, other: false, otherText: "" },
  fri: { morning: false, afternoon: false, other: false, otherText: "" },
  sat: { morning: false, afternoon: false, other: false, otherText: "" },
  sun: { morning: false, afternoon: false, other: false, otherText: "" },
};

const COPY = {
  zh: {
    formspreeEndpoint: "https://formspree.io/f/xvkajogp",
    homeHref: "/zh/",
    logoAlt: "坪常日 Pingna Day",
    navToggleLabel: "選單",
    navLinks: [
      { href: "/zh/#sparkling", label: "氣泡茶" },
      { href: "/zh/#story", label: "品牌故事" },
      { href: "/zh/#products", label: "更多產品" },
      { href: "/zh/#contact", label: "聯絡我們" },
    ],
    langSwitchHref: "/en/corporate-sample/",
    langSwitchLabel: "EN",
    introAlt: "坪常日氣泡茶介紹",
    eyebrow: "企業專屬試飲",
    title: "企業用戶免費樣品申請（二入組）",
    reminder:
      "同一間公司不同部門可分別領取，表單送出後會由專人聯繫，聯繫確認收件資訊後即安排寄出，本島預計三天內送達，離島五天內，不保證送達日。",
    successTitle: "申請已送出！",
    successDesc:
      "感謝您申請坪常日企業樣品（二入組）。我們將盡快由專人與您聯繫確認收件資訊並安排寄出。",
    successBtn: "再填寫一筆（其他部門）",
    companySection: "公司資訊",
    companyNameLabel: "公司全銜",
    companyNamePlaceholder: "例：坪常日股份有限公司",
    taxIdLabel: "公司統一編號",
    taxIdOptionalHint: "（選填）",
    taxIdPlaceholder: "請輸入 8 碼統一編號（若無可免填）",
    companyAddressLabel: "公司地址",
    companyAddressPlaceholder: "請輸入完整公司地址（含郵遞區號尤佳）",
    contactSection: "聯絡人資訊",
    contactNameLabel: "聯絡人姓名",
    contactNamePlaceholder: "請輸入姓名",
    contactTitleLabel: "聯絡人職稱",
    contactTitlePlaceholder: "例：福委會主委 / 採購專員",
    departmentLabel: "聯絡人所屬部門",
    departmentPlaceholder: "例：人資部 / 行銷部",
    mobilePhoneLabel: "聯絡人行動電話",
    mobilePhonePlaceholder: "例：0912-345-678",
    companyPhoneLabel: "聯絡人公司電話",
    companyPhonePlaceholder: "例：02-1234-5678 #123",
    phoneChoiceHint: "（行動電話、公司電話擇一必填）",
    shippingSection: "收件資訊",
    shippingAddressLabel: "收件地址",
    shippingAddressPlaceholder: "請輸入樣品寄送地址",
    sameAsCompanyAddress: "同公司地址",
    recipientNameLabel: "收件人姓名",
    recipientNamePlaceholder: "請輸入收件人姓名",
    sameAsContactName: "同聯絡人姓名",
    recipientPhoneLabel: "收件人電話",
    recipientPhonePlaceholder: "請輸入收件人聯絡電話",
    sameAsContactPhone: "同聯絡人電話",
    scheduleSection: "方便聯繫時段（可複選）",
    scheduleHint: "請勾選方便專人與您聯繫確認收件資訊的時段",
    days: {
      mon: "週一",
      tue: "週二",
      wed: "週三",
      thu: "週四",
      fri: "週五",
      sat: "週六",
      sun: "週日",
    } as Record<DayKey, string>,
    morningLabel: "上午（8-12）",
    afternoonLabel: "下午（13-17）",
    otherLabel: "其他（自填）",
    otherPlaceholder: "請填寫方便時段，例：17:30-18:30",
    submitBtn: "送出樣品申請",
    submittingBtn: "送出中...",
    errors: {
      phoneRequired: "請填寫聯絡人「行動電話」或「公司電話」（至少擇一）。",
      taxIdInvalid: "請輸入正確的 8 碼公司統一編號。",
      scheduleRequired: "請至少選擇一個方便聯繫時段。",
      otherTextRequired: (dayLabel: string) =>
        `請填寫${dayLabel}的「其他」方便聯繫時段。`,
      submitFailed: "表單送出失敗，請稍後再試。",
    },
    notProvided: "未填寫",
    footerImageAlt: "坪林溪流",
    footerCopy: "© 2026 坪常日。版權所有。",
  },
  en: {
    formspreeEndpoint: "https://formspree.io/f/xyewqykb",
    homeHref: "/en/",
    logoAlt: "Pingna Day 坪常日",
    navToggleLabel: "Menu",
    navLinks: [
      { href: "/en/#sparkling", label: "Sparkling Tea" },
      { href: "/en/#story", label: "Our Story" },
      { href: "/en/#products", label: "Products" },
      { href: "/en/#contact", label: "Contact" },
    ],
    langSwitchHref: "/zh/corporate-sample/",
    langSwitchLabel: "中文",
    introAlt: "Pingna Day Sparkling Tea Introduction",
    eyebrow: "Corporate Tasting Program",
    title: "Corporate Free Sample Request (2-Can Set)",
    reminder:
      "Different departments within the same company may apply separately. After submitting the form, a representative will contact you to confirm the shipping details before dispatch. Estimated delivery is within 3 days for Taiwan main island and 5 days for outlying islands; delivery dates are not guaranteed.",
    successTitle: "Application Submitted!",
    successDesc:
      "Thank you for requesting a Pingna Day corporate sample (2-can set). Our representative will contact you shortly to confirm your shipping details and arrange dispatch.",
    successBtn: "Submit Another Request (Other Department)",
    companySection: "Company Information",
    companyNameLabel: "Full Company Name",
    companyNamePlaceholder: "e.g., Pingna Day Co., Ltd.",
    taxIdLabel: "Company Tax ID / Unified Business No.",
    taxIdOptionalHint: "(Optional)",
    taxIdPlaceholder: "Enter Tax ID / Unified Business No. (optional)",
    companyAddressLabel: "Company Address",
    companyAddressPlaceholder: "Enter full company address (including postal code)",
    contactSection: "Contact Person",
    contactNameLabel: "Contact Name",
    contactNamePlaceholder: "Enter full name",
    contactTitleLabel: "Job Title",
    contactTitlePlaceholder: "e.g., HR Manager / Procurement Specialist",
    departmentLabel: "Department",
    departmentPlaceholder: "e.g., Human Resources / Marketing",
    mobilePhoneLabel: "Mobile Phone",
    mobilePhonePlaceholder: "e.g., 0912-345-678",
    companyPhoneLabel: "Office Phone",
    companyPhonePlaceholder: "e.g., 02-1234-5678 ext. 123",
    phoneChoiceHint: "(At least one phone number required)",
    shippingSection: "Shipping Information",
    shippingAddressLabel: "Shipping Address",
    shippingAddressPlaceholder: "Enter sample delivery address",
    sameAsCompanyAddress: "Same as Company Address",
    recipientNameLabel: "Recipient Name",
    recipientNamePlaceholder: "Enter recipient name",
    sameAsContactName: "Same as Contact Name",
    recipientPhoneLabel: "Recipient Phone",
    recipientPhonePlaceholder: "Enter recipient phone number",
    sameAsContactPhone: "Same as Contact Phone",
    scheduleSection: "Preferred Contact Times (Multiple Choice)",
    scheduleHint:
      "Select the times when our representative can best reach you to confirm shipping details",
    days: {
      mon: "Mon",
      tue: "Tue",
      wed: "Wed",
      thu: "Thu",
      fri: "Fri",
      sat: "Sat",
      sun: "Sun",
    } as Record<DayKey, string>,
    morningLabel: "Morning (8–12)",
    afternoonLabel: "Afternoon (13–17)",
    otherLabel: "Other (Specify)",
    otherPlaceholder: "Specify time, e.g., 17:30–18:30",
    submitBtn: "Submit Sample Request",
    submittingBtn: "Submitting...",
    errors: {
      phoneRequired:
        "Please provide either a Mobile Phone or Office Phone number.",
      taxIdInvalid: "Please enter a valid Company Tax ID.",
      scheduleRequired: "Please select at least one preferred contact time.",
      otherTextRequired: (dayLabel: string) =>
        `Please specify your "Other" preferred contact time for ${dayLabel}.`,
      submitFailed: "Submission failed. Please try again later.",
    },
    notProvided: "Not provided",
    footerImageAlt: "Pinglin River",
    footerCopy: "© 2026 Pingna Day. All rights reserved.",
  },
} as const;

export default function CorporateSampleClient({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const [navOpen, setNavOpen] = useState(false);

  // Company info
  const [companyName, setCompanyName] = useState("");
  const [taxId, setTaxId] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");

  // Contact info
  const [contactName, setContactName] = useState("");
  const [contactTitle, setContactTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [mobilePhone, setMobilePhone] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");

  // Shipping info + quick-copy toggles
  const [sameAsCompanyAddress, setSameAsCompanyAddress] = useState(false);
  const [customShippingAddress, setCustomShippingAddress] = useState("");

  const [sameAsContactName, setSameAsContactName] = useState(false);
  const [customRecipientName, setCustomRecipientName] = useState("");

  const [sameAsContactPhone, setSameAsContactPhone] = useState(false);
  const [customRecipientPhone, setCustomRecipientPhone] = useState("");

  // Contact schedule
  const [schedule, setSchedule] =
    useState<Record<DayKey, DaySchedule>>(INITIAL_SCHEDULE);

  // Submission state
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const effectiveShippingAddress = sameAsCompanyAddress
    ? companyAddress
    : customShippingAddress;
  const effectiveRecipientName = sameAsContactName
    ? contactName
    : customRecipientName;
  const effectiveContactPhone = mobilePhone.trim() || companyPhone.trim();
  const effectiveRecipientPhone = sameAsContactPhone
    ? effectiveContactPhone
    : customRecipientPhone;

  const toggleDaySlot = (
    day: DayKey,
    slot: "morning" | "afternoon" | "other"
  ) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: !prev[day][slot],
      },
    }));
  };

  const updateDayOtherText = (day: DayKey, value: string) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        otherText: value,
      },
    }));
  };

  const formatScheduleSummary = (): string[] => {
    const lines: string[] = [];
    for (const key of DAY_KEYS) {
      const s = schedule[key];
      const parts: string[] = [];
      if (s.morning) parts.push(t.morningLabel);
      if (s.afternoon) parts.push(t.afternoonLabel);
      if (s.other) {
        parts.push(
          s.otherText.trim()
            ? `${t.otherLabel} (${s.otherText.trim()})`
            : t.otherLabel
        );
      }
      if (parts.length > 0) {
        lines.push(`${t.days[key]}: ${parts.join(", ")}`);
      }
    }
    return lines;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!mobilePhone.trim() && !companyPhone.trim()) {
      setErrorMsg(t.errors.phoneRequired);
      return;
    }

    if (locale === "zh" && taxId.trim() && !/^\d{8}$/.test(taxId.trim())) {
      setErrorMsg(t.errors.taxIdInvalid);
      return;
    }

    const scheduleLines = formatScheduleSummary();
    if (scheduleLines.length === 0) {
      setErrorMsg(t.errors.scheduleRequired);
      return;
    }

    for (const key of DAY_KEYS) {
      if (schedule[key].other && !schedule[key].otherText.trim()) {
        setErrorMsg(t.errors.otherTextRequired(t.days[key]));
        return;
      }
    }

    setSubmitting(true);
    try {
      const payload =
        locale === "zh"
          ? {
              _subject: `企業樣品申請 - ${companyName.trim()} (${department.trim()})`,
              表單類型: "企業用戶免費樣品申請（二入組）",
              公司全銜: companyName.trim(),
              公司統一編號: taxId.trim() || t.notProvided,
              公司地址: companyAddress.trim(),
              聯絡人姓名: contactName.trim(),
              聯絡人職稱: contactTitle.trim(),
              聯絡人所屬部門: department.trim(),
              聯絡人行動電話: mobilePhone.trim() || t.notProvided,
              聯絡人公司電話: companyPhone.trim() || t.notProvided,
              收件地址: effectiveShippingAddress.trim(),
              收件人姓名: effectiveRecipientName.trim(),
              收件人電話: effectiveRecipientPhone.trim(),
              方便聯繫時段: scheduleLines.join(" | "),
            }
          : {
              _subject: `Corporate Sample Request - ${companyName.trim()} (${department.trim()})`,
              form_type: "Corporate Free Sample Request (2-Can Set)",
              company_name: companyName.trim(),
              tax_id: taxId.trim() || t.notProvided,
              company_address: companyAddress.trim(),
              contact_name: contactName.trim(),
              contact_title: contactTitle.trim(),
              department: department.trim(),
              mobile_phone: mobilePhone.trim() || t.notProvided,
              office_phone: companyPhone.trim() || t.notProvided,
              shipping_address: effectiveShippingAddress.trim(),
              recipient_name: effectiveRecipientName.trim(),
              recipient_phone: effectiveRecipientPhone.trim(),
              preferred_contact_times: scheduleLines.join(" | "),
            };

      const res = await fetch(t.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(t.errors.submitFailed);
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : t.errors.submitFailed
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setCompanyName("");
    setTaxId("");
    setCompanyAddress("");
    setContactName("");
    setContactTitle("");
    setDepartment("");
    setMobilePhone("");
    setCompanyPhone("");
    setSameAsCompanyAddress(false);
    setCustomShippingAddress("");
    setSameAsContactName(false);
    setCustomRecipientName("");
    setSameAsContactPhone(false);
    setCustomRecipientPhone("");
    setSchedule(INITIAL_SCHEDULE);
    setErrorMsg("");
    setSubmitted(false);
  };

  return (
    <div className="cs-page">
      {/* Header */}
      <header id="site-header">
        <nav className="container">
          <div className="logo">
            <a href={t.homeHref}>
              <img
                src="https://www.pingna-day.com/assets/images/pingna_day_logo.png"
                alt={t.logoAlt}
              />
            </a>
          </div>
          <button
            type="button"
            className={`nav-toggle${navOpen ? " open" : ""}`}
            aria-label={t.navToggleLabel}
            id="navToggle"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul
            className={`nav-links${navOpen ? " open" : ""}`}
            id="navLinks"
          >
            {t.navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setNavOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={t.langSwitchHref} className="lang-switch">
                {t.langSwitchLabel}
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="cs-main">
        <div className="cs-container">
          {/* Top Centered Introduction Image */}
          <div className="cs-intro-wrap">
            <img
              src="/assets/images/sparkling_tea_introduction.jpg"
              alt={t.introAlt}
              className="cs-intro-img"
            />
          </div>

          {/* Form Card */}
          <section className="cs-card">
            <div className="cs-card-header">
              <span className="cs-eyebrow">{t.eyebrow}</span>
              <h1 className="cs-title">{t.title}</h1>
            </div>

            {/* Reminder Notice between Header and Form */}
            <div role="note" className="cs-reminder">
              <p>{t.reminder}</p>
            </div>

            {submitted ? (
              <div className="cs-success">
                <div className="cs-success-icon">✓</div>
                <h2 className="cs-success-title">{t.successTitle}</h2>
                <p className="cs-success-desc">{t.successDesc}</p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="cs-reset-btn"
                >
                  {t.successBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="cs-form">
                {/* 1. 公司資訊 */}
                <div>
                  <h2 className="cs-section-title">{t.companySection}</h2>
                  <div className="cs-grid-2">
                    <div>
                      <label htmlFor="companyName" className="cs-label">
                        {t.companyNameLabel}{" "}
                        <span className="cs-required">*</span>
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder={t.companyNamePlaceholder}
                        className="cs-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="taxId" className="cs-label">
                        {t.taxIdLabel}{" "}
                        <span className="cs-hint-inline">
                          {t.taxIdOptionalHint}
                        </span>
                      </label>
                      <input
                        id="taxId"
                        type="text"
                        inputMode={locale === "zh" ? "numeric" : "text"}
                        maxLength={locale === "zh" ? 8 : 32}
                        value={taxId}
                        onChange={(e) => setTaxId(e.target.value)}
                        placeholder={t.taxIdPlaceholder}
                        className="cs-input"
                      />
                    </div>
                    <div className="cs-span-full">
                      <label htmlFor="companyAddress" className="cs-label">
                        {t.companyAddressLabel}{" "}
                        <span className="cs-required">*</span>
                      </label>
                      <input
                        id="companyAddress"
                        type="text"
                        required
                        value={companyAddress}
                        onChange={(e) => setCompanyAddress(e.target.value)}
                        placeholder={t.companyAddressPlaceholder}
                        className="cs-input"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. 聯絡人資訊 */}
                <div>
                  <h2 className="cs-section-title">{t.contactSection}</h2>
                  <div className="cs-grid-3">
                    <div>
                      <label htmlFor="contactName" className="cs-label">
                        {t.contactNameLabel}{" "}
                        <span className="cs-required">*</span>
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t.contactNamePlaceholder}
                        className="cs-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="contactTitle" className="cs-label">
                        {t.contactTitleLabel}{" "}
                        <span className="cs-required">*</span>
                      </label>
                      <input
                        id="contactTitle"
                        type="text"
                        required
                        value={contactTitle}
                        onChange={(e) => setContactTitle(e.target.value)}
                        placeholder={t.contactTitlePlaceholder}
                        className="cs-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="department" className="cs-label">
                        {t.departmentLabel}{" "}
                        <span className="cs-required">*</span>
                      </label>
                      <input
                        id="department"
                        type="text"
                        required
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        placeholder={t.departmentPlaceholder}
                        className="cs-input"
                      />
                    </div>
                  </div>
                  <div className="cs-grid-2">
                    <div>
                      <label htmlFor="mobilePhone" className="cs-label">
                        {t.mobilePhoneLabel}{" "}
                        <span className="cs-hint-inline">
                          {t.phoneChoiceHint}
                        </span>
                      </label>
                      <input
                        id="mobilePhone"
                        type="tel"
                        value={mobilePhone}
                        onChange={(e) => setMobilePhone(e.target.value)}
                        placeholder={t.mobilePhonePlaceholder}
                        className="cs-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="companyPhone" className="cs-label">
                        {t.companyPhoneLabel}{" "}
                        <span className="cs-hint-inline">
                          {t.phoneChoiceHint}
                        </span>
                      </label>
                      <input
                        id="companyPhone"
                        type="tel"
                        value={companyPhone}
                        onChange={(e) => setCompanyPhone(e.target.value)}
                        placeholder={t.companyPhonePlaceholder}
                        className="cs-input"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. 收件資訊 */}
                <div>
                  <h2 className="cs-section-title">{t.shippingSection}</h2>
                  <div className="cs-stack">
                    <div>
                      <div className="cs-label-row">
                        <label htmlFor="shippingAddress" className="cs-label">
                          {t.shippingAddressLabel}{" "}
                          <span className="cs-required">*</span>
                        </label>
                        <label className="cs-check-label">
                          <input
                            type="checkbox"
                            checked={sameAsCompanyAddress}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setSameAsCompanyAddress(checked);
                              if (!checked && !customShippingAddress) {
                                setCustomShippingAddress(companyAddress);
                              }
                            }}
                            className="cs-checkbox"
                          />
                          {t.sameAsCompanyAddress}
                        </label>
                      </div>
                      <input
                        id="shippingAddress"
                        type="text"
                        required
                        readOnly={sameAsCompanyAddress}
                        value={effectiveShippingAddress}
                        onChange={(e) =>
                          setCustomShippingAddress(e.target.value)
                        }
                        placeholder={t.shippingAddressPlaceholder}
                        className={`cs-input${
                          sameAsCompanyAddress ? " cs-input-readonly" : ""
                        }`}
                      />
                    </div>

                    <div className="cs-grid-2">
                      <div>
                        <div className="cs-label-row">
                          <label htmlFor="recipientName" className="cs-label">
                            {t.recipientNameLabel}{" "}
                            <span className="cs-required">*</span>
                          </label>
                          <label className="cs-check-label">
                            <input
                              type="checkbox"
                              checked={sameAsContactName}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setSameAsContactName(checked);
                                if (!checked && !customRecipientName) {
                                  setCustomRecipientName(contactName);
                                }
                              }}
                              className="cs-checkbox"
                            />
                            {t.sameAsContactName}
                          </label>
                        </div>
                        <input
                          id="recipientName"
                          type="text"
                          required
                          readOnly={sameAsContactName}
                          value={effectiveRecipientName}
                          onChange={(e) =>
                            setCustomRecipientName(e.target.value)
                          }
                          placeholder={t.recipientNamePlaceholder}
                          className={`cs-input${
                            sameAsContactName ? " cs-input-readonly" : ""
                          }`}
                        />
                      </div>

                      <div>
                        <div className="cs-label-row">
                          <label htmlFor="recipientPhone" className="cs-label">
                            {t.recipientPhoneLabel}{" "}
                            <span className="cs-required">*</span>
                          </label>
                          <label className="cs-check-label">
                            <input
                              type="checkbox"
                              checked={sameAsContactPhone}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setSameAsContactPhone(checked);
                                if (!checked && !customRecipientPhone) {
                                  setCustomRecipientPhone(
                                    effectiveContactPhone
                                  );
                                }
                              }}
                              className="cs-checkbox"
                            />
                            {t.sameAsContactPhone}
                          </label>
                        </div>
                        <input
                          id="recipientPhone"
                          type="tel"
                          required
                          readOnly={sameAsContactPhone}
                          value={effectiveRecipientPhone}
                          onChange={(e) =>
                            setCustomRecipientPhone(e.target.value)
                          }
                          placeholder={t.recipientPhonePlaceholder}
                          className={`cs-input${
                            sameAsContactPhone ? " cs-input-readonly" : ""
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. 方便聯繫時段 */}
                <div>
                  <h2 className="cs-section-title">
                    {t.scheduleSection}{" "}
                    <span className="cs-required">*</span>
                  </h2>
                  <p className="cs-section-hint">{t.scheduleHint}</p>
                  <div className="cs-schedule-list">
                    {DAY_KEYS.map((key) => {
                      const dayData = schedule[key];
                      return (
                        <div key={key} className="cs-schedule-row">
                          <span className="cs-day-name">{t.days[key]}</span>
                          <div className="cs-day-slots">
                            <label className="cs-slot-label">
                              <input
                                type="checkbox"
                                checked={dayData.morning}
                                onChange={() => toggleDaySlot(key, "morning")}
                                className="cs-checkbox"
                              />
                              {t.morningLabel}
                            </label>
                            <label className="cs-slot-label">
                              <input
                                type="checkbox"
                                checked={dayData.afternoon}
                                onChange={() => toggleDaySlot(key, "afternoon")}
                                className="cs-checkbox"
                              />
                              {t.afternoonLabel}
                            </label>
                            <label className="cs-slot-label">
                              <input
                                type="checkbox"
                                checked={dayData.other}
                                onChange={() => toggleDaySlot(key, "other")}
                                className="cs-checkbox"
                              />
                              {t.otherLabel}
                            </label>
                            {dayData.other && (
                              <input
                                type="text"
                                value={dayData.otherText}
                                onChange={(e) =>
                                  updateDayOtherText(key, e.target.value)
                                }
                                placeholder={t.otherPlaceholder}
                                className="cs-other-input"
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {errorMsg && (
                  <div role="alert" className="cs-error">
                    {errorMsg}
                  </div>
                )}

                <div className="cs-submit-wrap">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cs-submit-btn"
                  >
                    {submitting ? t.submittingBtn : t.submitBtn}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      {/* Footer Image */}
      <img
        src="https://www.pingna-day.com/assets/images/pingna_day_home_2.jpg"
        alt={t.footerImageAlt}
        style={{ width: "100%", display: "block" }}
      />

      {/* Footer */}
      <footer>
        <div className="footer-social">
          <a
            target="_blank"
            href="https://www.facebook.com/Pingna.Day"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
          <a
            target="_blank"
            href="https://instagram.com/pingna.day"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            target="_blank"
            href="https://www.threads.com/@pingna.day"
            rel="noopener noreferrer"
          >
            Threads
          </a>
        </div>
        <div className="footer-company">
          <div>坪常日股份有限公司 Pingna Day Co. Ltd.</div>
          <div>
            <a href="tel:+886226656068">+886 2-2665-6068</a>
          </div>
        </div>
        <p className="footer-copy">{t.footerCopy}</p>
      </footer>
    </div>
  );
}
