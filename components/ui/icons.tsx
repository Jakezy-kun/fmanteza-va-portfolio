// The site's interface icons (Phosphor), in one place.
// Weight follows the icon's job:
//   duotone - feature and label icons (section badges, cards, metadata)
//   bold    - controls (arrows, close, menu), which must stay crisp when small
//   fill    - media controls and rating marks
// To change the style of the whole site, edit this file only.
import {
  ArrowSquareOut,
  ArrowUp as PhArrowUp,
  ArrowUpRight as PhArrowUpRight,
  ArrowsOutSimple,
  Binoculars,
  Briefcase as PhBriefcase,
  Buildings,
  CalendarBlank,
  CalendarDots,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check as PhCheck,
  CheckCircle,
  Clock as PhClock,
  Cloud as PhCloud,
  Code,
  Copy as PhCopy,
  Database as PhDatabase,
  DeviceMobile,
  Devices,
  DownloadSimple,
  EnvelopeSimple,
  FolderOpen,
  GameController,
  Globe as PhGlobe,
  GraduationCap as PhGraduationCap,
  Handshake,
  HardDrives,
  Images as PhImages,
  Lightbulb as PhLightbulb,
  List,
  MagnifyingGlass,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  MapPin as PhMapPin,
  Medal,
  Microphone,
  Moon as PhMoon,
  Palette as PhPalette,
  Pause as PhPause,
  PenNib,
  Play as PhPlay,
  PresentationChart,
  RocketLaunch,
  SealCheck,
  Shapes as PhShapes,
  ShieldCheck as PhShieldCheck,
  Sparkle as PhSparkle,
  Stack,
  Star as PhStar,
  StarFour,
  Sun as PhSun,
  Target as PhTarget,
  Trophy as PhTrophy,
  UserCircle,
  UserFocus,
  Wrench as PhWrench,
  X as PhX,
  type Icon,
  type IconProps,
  type IconWeight,
} from "@phosphor-icons/react"

export type AppIcon = (props: IconProps) => React.JSX.Element

/** A Phosphor glyph with the site's default weight, size and screen-reader behaviour. */
const make = (Glyph: Icon, weight: IconWeight): AppIcon =>
  function AppGlyph(props: IconProps) {
    return <Glyph weight={weight} size={24} aria-hidden={props["aria-label"] ? undefined : true} {...props} />
  }

// feature and label icons
export const Award = make(Medal, "duotone")
export const BadgeCheck = make(SealCheck, "duotone")
export const Briefcase = make(PhBriefcase, "duotone")
export const Building2 = make(Buildings, "duotone")
export const Calendar = make(CalendarBlank, "duotone")
export const CalendarDays = make(CalendarDots, "duotone")
export const CheckCircle2 = make(CheckCircle, "duotone")
export const Clock = make(PhClock, "duotone")
export const Cloud = make(PhCloud, "duotone")
export const CodeXml = make(Code, "duotone")
export const Copy = make(PhCopy, "duotone")
export const Database = make(PhDatabase, "duotone")
export const Download = make(DownloadSimple, "duotone")
export const FolderGit2 = make(FolderOpen, "duotone")
export const Gamepad2 = make(GameController, "duotone")
export const Globe = make(PhGlobe, "duotone")
export const GraduationCap = make(PhGraduationCap, "duotone")
export const HeartHandshake = make(Handshake, "duotone")
export const Images = make(PhImages, "duotone")
export const Layers = make(Stack, "duotone")
export const Lightbulb = make(PhLightbulb, "duotone")
export const Mail = make(EnvelopeSimple, "duotone")
export const MapPin = make(PhMapPin, "duotone")
export const Mic = make(Microphone, "duotone")
export const MonitorSmartphone = make(Devices, "duotone")
export const Moon = make(PhMoon, "duotone")
export const Palette = make(PhPalette, "duotone")
export const PenTool = make(PenNib, "duotone")
export const Presentation = make(PresentationChart, "duotone")
export const Rocket = make(RocketLaunch, "duotone")
export const ScanSearch = make(UserFocus, "duotone")
export const SearchX = make(MagnifyingGlassMinus, "duotone")
export const Server = make(HardDrives, "duotone")
export const Shapes = make(PhShapes, "duotone")
export const ShieldCheck = make(PhShieldCheck, "duotone")
export const Smartphone = make(DeviceMobile, "duotone")
export const Sparkles = make(PhSparkle, "duotone")
export const Sun = make(PhSun, "duotone")
export const Target = make(PhTarget, "duotone")
export const Telescope = make(Binoculars, "duotone")
export const Trophy = make(PhTrophy, "duotone")
export const UserRound = make(UserCircle, "duotone")
export const Wrench = make(PhWrench, "duotone")

// controls
export const ArrowUp = make(PhArrowUp, "bold")
export const ArrowUpRight = make(PhArrowUpRight, "bold")
export const Check = make(PhCheck, "bold")
export const ChevronDown = make(CaretDown, "bold")
export const ChevronLeft = make(CaretLeft, "bold")
export const ChevronRight = make(CaretRight, "bold")
export const Expand = make(ArrowsOutSimple, "bold")
export const ExternalLink = make(ArrowSquareOut, "bold")
export const Menu = make(List, "bold")
export const Search = make(MagnifyingGlass, "bold")
export const X = make(PhX, "bold")
export const ZoomIn = make(MagnifyingGlassPlus, "bold")

// media controls and rating marks
export const Pause = make(PhPause, "fill")
export const Play = make(PhPlay, "fill")
export const Sparkle = make(StarFour, "fill")
export const Star = make(PhStar, "fill")
