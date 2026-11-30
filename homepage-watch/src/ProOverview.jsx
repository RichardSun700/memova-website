import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { ProCampaignStage } from "./ProCampaignStage";
import "./ProOverview.css";

const subscriptionPrices = {
  us: {
    pro: { monthly: "US$4.99", annual: "US$39" },
    unlimited: { monthly: "US$19.99", annual: "US$149" },
  },
  cn: {
    pro: { monthly: "¥24", annual: "¥239" },
    unlimited: { monthly: "¥98", annual: "¥898" },
  },
};

export function ProOverview({
  copy,
  lang = "zh",
  onOpenCase,
  appStoreUrl,
}) {
  const language = lang === "en" ? "en" : "zh";
  const L = (zh, en) => (language === "zh" ? zh : en);
  const features = copy.proFeatures || [];
  const [selected, setSelected] = useState(0);
  const [billing, setBilling] = useState("annual");
  const [selectedRegion, setSelectedRegion] = useState(null);
  const region = selectedRegion ?? (language === "zh" ? "cn" : "us");
  const prices = subscriptionPrices[region];
  const period = billing === "annual" ? copy.perYear : copy.perMonth;
  const active = Math.min(selected, Math.max(0, features.length - 1));
  return (
    <div className="pro-overview" data-lang={language}>
      <ProCampaignStage
        features={features} active={active} lang={language}
        onSelect={setSelected} onOpenCase={onOpenCase}
      />

      <div className="pro-overview-plan">
        <div className="pro-overview-purchase">
          <div className="pro-overview-controls">
            <div className="pro-overview-switch" role="group" aria-label={copy.regionLabel}>
              {Object.entries(copy.regions).map(([id, label]) => (
                <button type="button" key={id} aria-pressed={region === id}
                  onClick={() => setSelectedRegion(id)}>{label}</button>
              ))}
            </div>
            <div className="pro-overview-switch pro-overview-billing" role="group" aria-label={copy.billingLabel}>
              <button type="button" aria-pressed={billing === "monthly"}
                onClick={() => setBilling("monthly")}>{copy.monthly}</button>
              <button type="button" aria-pressed={billing === "annual"}
                onClick={() => setBilling("annual")}>{copy.annual}</button>
            </div>
          </div>
          <a className="pro-overview-download" href={appStoreUrl} target="_blank" rel="noreferrer" aria-label={L("在 App Store 下载 Memova AI", "Download Memova AI on the App Store")}>
            {L("下载 Memova", "Get Memova")}<ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="pro-overview-cloud-plans" role="group" aria-label={copy.cloudPlansLabel}>
          {copy.cloudPlans.map((plan) => (
            <div className="pro-overview-cloud-plan" key={plan.id}>
              <div className="pro-overview-plan-heading">
                <h3>{plan.name}</h3>
                {plan.id === "unlimited" && <p className="pro-overview-availability">{copy.comingSoon}</p>}
              </div>
              <p className="pro-overview-price" aria-live="polite" aria-atomic="true">
                {prices[plan.id] ? (
                  <><strong>{prices[plan.id][billing]}</strong><span>{period}</span></>
                ) : (
                  <strong>{region === "cn" ? "¥0" : "US$0"}</strong>
                )}
              </p>
              <dl>
                <div>
                  <dt>{copy.cloudProcessingLabel}</dt>
                  <dd>{plan.processing}</dd>
                </div>
                <div>
                  <dt>{copy.cloudTranscriptionLabel}</dt>
                  <dd>{plan.transcription}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
        <p className="pro-overview-terms">{copy.subscriptionNote}</p>
      </div>
    </div>
  );
}

export default ProOverview;
