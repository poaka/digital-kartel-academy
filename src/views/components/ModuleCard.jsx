// View (Component) : Carte d'un service / module de formation pratique (Titre, Description courte, Bénéfice client)

import {
  Megaphone,
  Users,
  ShoppingCart,
  PenTool,
  Film,
  Palette,
  TrendingUp,
  Search,
  CheckCircle2,
} from 'lucide-react';

const ICON_MAP = {
  Megaphone,
  Users,
  ShoppingCart,
  PenTool,
  Film,
  Palette,
  TrendingUp,
  Search,
};

export default function ModuleCard({ module }) {
  const IconComponent = ICON_MAP[module.iconName] || TrendingUp;

  return (
    <article className="ui-transition bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] hover:border-[#1273C4] shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between h-full group">
      <div>
        {/* Visuel du service avec badge et icône */}
        {module.image && (
          <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#0F172A]">
            <img
              src={module.image}
              alt={module.imageAlt || module.title}
              loading="lazy"
              width="420"
              height="240"
              className="ui-transition w-full h-full object-cover group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E5C]/70 via-transparent to-transparent" />
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-xs border border-[#E2E8F0] flex items-center justify-center text-[#0A2E5C] shadow-xs">
                <IconComponent className="w-5 h-5 text-[#1273C4]" aria-hidden="true" />
              </div>
              <span className="text-xs font-extrabold tracking-wider text-white bg-[#0A2E5C]/90 backdrop-blur-xs px-3 py-1 rounded-full border border-white/15">
                SERVICE {module.number}
              </span>
            </div>
          </div>
        )}

        <div className="p-6 md:p-7 pb-0 space-y-3">
          {/* 1. Titre du service (strictement issu de brief.md) */}
          <h3 className="text-lg md:text-xl font-bold text-[#0A2E5C] leading-snug">
            {module.title}
          </h3>

          {/* 2. Description courte */}
          <p className="text-sm md:text-base text-[#475569] leading-relaxed">
            {module.shortDesc}
          </p>
        </div>
      </div>

      {/* 3. Bénéfice client mis en valeur */}
      <div className="p-6 md:p-7 pt-5">
        <div className="pt-4 border-t border-[#F1F5F9]">
          <div className="bg-[#F8FAFC] rounded-xl p-3.5 border border-[#E2E8F0] flex items-start gap-2.5">
            <CheckCircle2
              className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm leading-relaxed">
              <span className="font-bold text-[#0A2E5C]">Bénéfice client : </span>
              <span className="text-[#0F172A]">{module.clientBenefit}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
