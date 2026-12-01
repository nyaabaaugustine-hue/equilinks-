import { getTranslations } from "next-intl/server";

export async function NextSteps() {
  const t = await getTranslations("NextSteps");
  const steps = [
    { n: "01", title: t("step1Title"), text: t("step1Text") },
    { n: "02", title: t("step2Title"), text: t("step2Text") },
    { n: "03", title: t("step3Title"), text: t("step3Text") }
  ];

  return (
    <ol className="next-steps">
      {steps.map((step) => (
        <li key={step.n}>
          <span>{step.n}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}