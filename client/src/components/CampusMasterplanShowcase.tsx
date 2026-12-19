import {
  ArrowRight,
  Compass,
  Download,
  ExternalLink,
  Maximize2,
  MapPin,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { routePaths, type Language } from "@/lib/site-content";

export const MASTERPLAN_IMAGE_PATH = "/images/travaux/plan-directeur-brostage.jpg";

export type CampusFacility = {
  num: string;
  zone: "spiritual" | "education" | "health" | "admin" | "community" | "technical" | "residential";
  title: { fr: string; en: string };
  detail: { fr: string; en: string };
};

export const campusFacilities: CampusFacility[] = [
  {
    num: "01",
    zone: "spiritual",
    title: { fr: "Sanctuaire chrétien", en: "Christian Sanctuary" },
    detail: {
      fr: "Capacité de 200 à 300 places avec parvis central de rassemblement.",
      en: "200–300 seat worship sanctuary opening onto a central gathering plaza.",
    },
  },
  {
    num: "02",
    zone: "education",
    title: { fr: "École chrétienne", en: "Christian School" },
    detail: {
      fr: "Salles de classe sur deux niveaux, cour intérieure et plateau sportif sécurisé.",
      en: "Two-story classrooms enclosing an inner courtyard and sports court.",
    },
  },
  {
    num: "03",
    zone: "health",
    title: { fr: "Centre de santé", en: "Community Health Center" },
    detail: {
      fr: "Cliniques périodiques, soins de première ligne et accès direct ambulance / urgences.",
      en: "Periodic clinics, primary care, and dedicated emergency ambulance access.",
    },
  },
  {
    num: "04",
    zone: "admin",
    title: { fr: "Bureaux administratifs", en: "Administrative Offices" },
    detail: {
      fr: "Direction et gestion opérationnelle de la Fondation, stationnement & dépose-minute.",
      en: "Foundation management hub with visitor parking and drop-off bay.",
    },
  },
  {
    num: "05",
    zone: "community",
    title: { fr: "Cafétéria communautaire", en: "Community Cafeteria" },
    detail: {
      fr: "Préparation et distribution de repas scolaires et communautaires.",
      en: "Preparation and daily service of school and community meals.",
    },
  },
  {
    num: "06",
    zone: "community",
    title: { fr: "Magasin communautaire", en: "Community Provision Store" },
    detail: {
      fr: "Produits alimentaires essentiels à bon marché avec voie d’accès livraison.",
      en: "Affordable staple food provisions with dedicated delivery access.",
    },
  },
  {
    num: "07",
    zone: "technical",
    title: { fr: "Station d’eau potable", en: "Clean Water Station" },
    detail: {
      fr: "Puits artésien, pompage solaire, captation, filtration et château de stockage.",
      en: "Artesian well, solar pumping, filtration treatment, and elevated storage.",
    },
  },
  {
    num: "08",
    zone: "technical",
    title: { fr: "Blocs sanitaires", en: "Sanitation Blocks" },
    detail: {
      fr: "Installations sanitaires hygiéniques dédiées aux élèves et à l’usage communautaire.",
      en: "Hygienic restroom facilities serving both students and the community.",
    },
  },
  {
    num: "09",
    zone: "residential",
    title: { fr: "Dortoir scolaire", en: "Student Dormitory" },
    detail: {
      fr: "Hébergement encadré sur deux niveaux pour les élèves des localités éloignées.",
      en: "Supervised two-story boarding facility for students from remote areas.",
    },
  },
  {
    num: "10",
    zone: "residential",
    title: { fr: "Résidence privée & accueil missionnaire", en: "Private & Missionary Residence" },
    detail: {
      fr: "5 chambres avec accès indépendant pour l’accueil des équipes missionnaires.",
      en: "5-bedroom residence with independent gate for visiting mission teams.",
    },
  },
];

type Props = {
  language: Language;
  variant?: "home" | "haiti";
};

export default function CampusMasterplanShowcase({ language, variant = "haiti" }: Props) {
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const isFr = language === "fr";

  const openViewer = () => {
    setZoomed(false);
    setIsViewerOpen(true);
  };

  const closeViewer = () => {
    setIsViewerOpen(false);
    setZoomed(false);
  };

  useEffect(() => {
    if (!isViewerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isViewerOpen]);

  return (
    <section
      className={`masterplan-showcase section-space ${variant === "home" ? "masterplan-showcase--home" : "masterplan-showcase--haiti"}`}
      id="plan-directeur"
      aria-labelledby="masterplan-heading"
    >
      <div className="container">
        {/* Editorial Header */}
        <div className="masterplan-showcase__header">
          <div className="masterplan-showcase__header-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              {isFr
                ? "Plan directeur d’aménagement – APS (Plan PM-01)"
                : "Master Development & Construction Plan – APS (Plan PM-01)"}
            </p>
            <h2 id="masterplan-heading">
              {isFr
                ? "Esquisse architecturale du Campus de Brostage – Dondon."
                : "Architectural Masterplan of the Brostage – Dondon Campus."}
            </h2>
            <p className="masterplan-showcase__lead">
              {isFr
                ? "Découvrez la vision d’ensemble du futur complexe éducatif, communautaire et spirituel de la Fondation Blessed Vally (à environ 150 m de la RN3) : dix infrastructures complémentaires réunies autour d’un parvis central sécurisé et verdoyant."
                : "Explore the comprehensive layout of Blessed Vally Foundation’s educational, community, and spiritual campus (~150 m off Highway RN3): ten interconnected facilities organized around a safe, landscaped central plaza."}
            </p>
          </div>

          <div className="masterplan-showcase__meta-box">
            <div className="masterplan-meta-row">
              <span className="masterplan-meta-row__label">{isFr ? "Localisation" : "Location"}</span>
              <span className="masterplan-meta-row__val">
                <MapPin size={13} /> Brostage – Dondon, Haïti (RN3)
              </span>
            </div>
            <div className="masterplan-meta-row">
              <span className="masterplan-meta-row__label">{isFr ? "Phase & Réf." : "Phase & Ref."}</span>
              <span className="masterplan-meta-row__val">
                <Compass size={13} /> {isFr ? "Esquisse APS • PM-01 (Rév. 01)" : "APS Concept • PM-01 (Rev. 01)"}
              </span>
            </div>
          </div>
        </div>

        {/* High-Visibility Architectural Plan Frame */}
        <div className="masterplan-board">
          <div className="masterplan-board__topbar">
            <span className="masterplan-board__notice">
              {isFr
                ? "Esquisse conceptuelle — limites foncières définitives à confirmer par arpentage officiel"
                : "Conceptual architectural sketch — final parcel boundaries subject to official land survey"}
            </span>
            <div className="masterplan-board__tools">
              <button
                type="button"
                className="masterplan-tool-btn"
                onClick={openViewer}
              >
                <Maximize2 size={14} />
                <span>{isFr ? "Plein écran & Zoom HD" : "Fullscreen & HD Zoom"}</span>
              </button>
              <a
                href={MASTERPLAN_IMAGE_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="masterplan-tool-btn masterplan-tool-btn--ghost"
              >
                <ExternalLink size={14} />
                <span>{isFr ? "Ouvrir l’original" : "Open original"}</span>
              </a>
            </div>
          </div>

          <div
            className="masterplan-board__canvas"
            onClick={openViewer}
            role="button"
            tabIndex={0}
            aria-label={
              isFr
                ? "Agrandir le plan directeur d'aménagement du Campus de Brostage – Dondon"
                : "Enlarge the Brostage – Dondon Campus Masterplan"
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openViewer();
              }
            }}
          >
            <img
              src={MASTERPLAN_IMAGE_PATH}
              alt={
                isFr
                  ? "Plan directeur d’aménagement et de construction (APS) du Campus de Brostage – Dondon : Sanctuaire chrétien, École chrétienne, Centre de santé, Bureaux, Cafétéria, Magasin communautaire, Eau potable, Blocs sanitaires, Dortoir scolaire et Résidence"
                  : "Master Development & Construction Plan (APS) for Brostage – Dondon Campus showing all 10 planned Christian educational, healthcare, water, and community facilities"
              }
              className="masterplan-board__img"
              loading="eager"
            />
            <div className="masterplan-board__zoom-hint">
              <ZoomIn size={15} />
              <span>
                {isFr
                  ? "Cliquer sur la planche pour inspecter les légendes et façades en haute définition"
                  : "Click blueprint to inspect legends and architectural elevations in high definition"}
              </span>
            </div>
          </div>
        </div>

        {/* 10 Numbered Campus Facilities Legend */}
        <div className="masterplan-legend">
          <div className="masterplan-legend__head">
            <h3>
              {isFr
                ? "Nomenclature des 10 pôles du campus (repères ① à ⑩)"
                : "Directory of the 10 Campus Facilities (Markers ① to ⑩)"}
            </h3>
            <p>
              {isFr
                ? "Chaque numéro correspond directement aux repères figurant sur la planche architecturale ci-dessus."
                : "Each number maps directly to the numbered markers on the architectural plan above."}
            </p>
          </div>

          <div className="masterplan-legend__grid">
            {campusFacilities.map((item) => (
              <div key={item.num} className="masterplan-facility-card">
                <span className={`masterplan-facility-card__num masterplan-facility-card__num--${item.zone}`}>
                  {item.num}
                </span>
                <div className="masterplan-facility-card__body">
                  <h4>{item.title[language]}</h4>
                  <p>{item.detail[language]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="masterplan-showcase__footer">
          <p className="masterplan-showcase__footer-note">
            {isFr
              ? "Ce plan directeur guide le déploiement progressif des travaux sur le terrain, en commençant par les urgences vitales : eau potable (⑦), blocs sanitaires (⑧), cafétéria communautaire (⑤) et école chrétienne (②)."
              : "This masterplan guides phased construction on the ground, prioritizing vital community needs first: clean drinking water (⑦), sanitation blocks (⑧), community cafeteria (⑤), and the Christian school (②)."}
          </p>
          <div className="masterplan-showcase__actions">
            {variant === "home" ? (
              <>
                <Link href={routePaths.haiti} className="button button--coral">
                  <span>{isFr ? "Suivre l’avancement du chantier" : "Explore Haiti construction progress"}</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href={routePaths.donate} className="button button--outline">
                  <span>{isFr ? "Soutenir la construction" : "Support Campus Construction"}</span>
                </Link>
              </>
            ) : (
              <>
                <Link href={routePaths.donate} className="button button--coral">
                  <span>{isFr ? "Contribuer à l’édification du campus" : "Contribute to Campus Construction"}</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={MASTERPLAN_IMAGE_PATH}
                  download="BVF-Plan-Directeur-Campus-Brostage-Dondon-PM01.jpg"
                  className="button button--paper"
                >
                  <Download size={15} />
                  <span>{isFr ? "Télécharger la planche (JPG)" : "Download Blueprint (JPG)"}</span>
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* High-Definition Interactive Fullscreen Lightbox with Pan/Zoom */}
      {isViewerOpen && (
        <div
          className="masterplan-modal"
          onClick={closeViewer}
          role="dialog"
          aria-modal="true"
          aria-label={
            isFr
              ? "Inspection haute définition du Plan Directeur du Campus de Brostage"
              : "High-definition inspection of the Brostage Campus Masterplan"
          }
        >
          <div
            className="masterplan-modal__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="masterplan-modal__bar">
              <div className="masterplan-modal__title">
                <span className="masterplan-modal__code">PM-01 • APS</span>
                <strong>
                  {isFr
                    ? "Plan Directeur d’Aménagement — Campus de Brostage, Dondon"
                    : "Master Development Plan — Brostage Campus, Dondon"}
                </strong>
              </div>

              <div className="masterplan-modal__controls">
                <button
                  type="button"
                  className="masterplan-modal__btn"
                  onClick={() => setZoomed((z) => !z)}
                  title={zoomed ? (isFr ? "Ajuster à l’écran" : "Fit to screen") : (isFr ? "Zoom 185% pour lire les textes" : "Zoom 185% to read fine print")}
                >
                  {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  <span>
                    {zoomed
                      ? isFr ? "Ajuster à l’écran" : "Fit screen"
                      : isFr ? "Loupe 185% (lire la légende)" : "Zoom 185% (read legend)"}
                  </span>
                </button>
                {zoomed && (
                  <button
                    type="button"
                    className="masterplan-modal__btn"
                    onClick={() => setZoomed(false)}
                    aria-label={isFr ? "Réinitialiser" : "Reset zoom"}
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
                <a
                  href={MASTERPLAN_IMAGE_PATH}
                  download="BVF-Plan-Directeur-Campus-Brostage-Dondon-PM01.jpg"
                  className="masterplan-modal__btn"
                >
                  <Download size={15} />
                  <span>{isFr ? "Télécharger" : "Download"}</span>
                </a>
                <button
                  type="button"
                  className="masterplan-modal__close"
                  onClick={closeViewer}
                  aria-label={isFr ? "Fermer" : "Close"}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className={`masterplan-modal__viewport ${zoomed ? "is-zoomed" : ""}`}>
              <img
                src={MASTERPLAN_IMAGE_PATH}
                alt={
                  isFr
                    ? "Plan directeur complet du Campus de Brostage – Dondon"
                    : "Full Masterplan of the Brostage – Dondon Campus"
                }
                onClick={() => setZoomed((z) => !z)}
                title={
                  zoomed
                    ? isFr ? "Cliquer pour dézoomer" : "Click to zoom out"
                    : isFr ? "Cliquer pour zoomer sur les détails" : "Click to zoom into details"
                }
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
