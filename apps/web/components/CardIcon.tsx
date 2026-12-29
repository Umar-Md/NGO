import {
  BookOpen,
  Scale,
  ShieldCheck,
  FileSearch,
  HeartHandshake,
  Users,
  Landmark,
  Megaphone,
  ClipboardCheck,
  MapPin,
  Globe,
  Camera,
  CalendarDays,
  Droplets,
  Zap,
  Wheat,
  Fish,
  Recycle,
  Equal,
  Inbox,
  BadgeCheck,
  MessagesSquare,
  FilePenLine,
  Clock3,
  CheckCheck,
  Phone,
  BellRing,
  Target,
  Eye,
  HandCoins,
  Sprout,
  GraduationCap,
  Stethoscope,
  Accessibility,
  BriefcaseBusiness,
  type LucideIcon,
} from "lucide-react";

const icons: readonly [RegExp, LucideIcon][] = [
  [/^receive$/i, Inbox],
  [/^register$/i, ClipboardCheck],
  [/^verify$/i, BadgeCheck],
  [/^counsel$/i, MessagesSquare],
  [/^draft/i, FilePenLine],
  [/follow.up/i, Clock3],
  [/^close$/i, CheckCheck],
  [/water|sanitation/i, Droplets],
  [/energy/i, Zap],
  [/hunger|food/i, Wheat],
  [/below water|ocean|marine/i, Fish],
  [/consumption|recycl/i, Recycle],
  [/equality|inequalit/i, Equal],
  [/alert|red alert/i, BellRing],
  [/mission|purpose/i, Target],
  [/vision/i, Eye],
  [/disabil|accessibility/i, Accessibility],
  [/health|medical/i, Stethoscope],
  [/research|document|case.study|report/i, FileSearch],
  [/justice|legal|rights|lawful/i, Scale],
  [/protect|safe|privacy|dignity/i, ShieldCheck],
  [/accountab|transparen|monitor|conduct/i, ClipboardCheck],
  [/education|learn|school|literacy/i, GraduationCap],
  [/resource|publication|download/i, BookOpen],
  [/media|gallery|photo|archive/i, Camera],
  [/event|activit|campaign/i, CalendarDays],
  [/awareness|advoca|press|news|announcement/i, Megaphone],
  [/help|guidance|helpline|contact|emergency/i, Phone],
  [/representative|district|office|place/i, MapPin],
  [/volunteer|leader|member|team/i, Users],
  [/partner|collaborat|community|inclusion|people/i, HeartHandshake],
  [/govern|institution|organisation|about/i, Landmark],
  [/environment|agricultur|forest|sustainab/i, Sprout],
  [/sdg|development|state|global/i, Globe],
  [/donat|contribution|free/i, HandCoins],
  [/employment|skill|livelihood/i, BriefcaseBusiness],
];

export function CardIcon({
  label,
  inverse = false,
  small = false,
}: {
  label: string;
  inverse?: boolean;
  small?: boolean;
}) {
  const Icon =
    icons.find(([pattern]) => pattern.test(label))?.[1] ?? HeartHandshake;
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-xl border transition-colors duration-200 ${small ? "size-8" : "size-10"} ${inverse ? "border-white/10 bg-white/8 text-[#ffb99d]" : "border-brand-orange/10 bg-brand-orange/7 text-brand-action group-hover:bg-brand-action group-hover:text-white"}`}
    >
      <Icon size={small ? 17 : 21} strokeWidth={1.65} />
    </span>
  );
}
