// Full-colour technology logos from Devicon (MIT), copied into public/logos/tech.
import Image from "next/image"
import type { LogoIcon } from "@/components/ui/logo-marquee"

const devicon = (name: string, extraClass = ""): LogoIcon =>
  function TechLogo({ className = "" }) {
    return (
      <Image
        src={`/logos/tech/${name}.svg`}
        alt=""
        width={24}
        height={24}
        unoptimized
        className={`object-contain ${extraClass} ${className}`}
      />
    )
  }

export const Html5Logo = devicon("html5")
export const Css3Logo = devicon("css3")
export const JavaScriptLogo = devicon("javascript")
export const TypeScriptLogo = devicon("typescript")
export const ReactLogo = devicon("react")
export const VueLogo = devicon("vuejs")
export const JavaLogo = devicon("java")
export const PhpLogo = devicon("php")
export const NodeLogo = devicon("nodejs")
export const PythonLogo = devicon("python")
// MySQL's navy mark disappears on dark tiles, so lift it there.
export const MySqlLogo = devicon("mysql", "dark:brightness-[1.8]")
export const PostgreSqlLogo = devicon("postgresql")
export const MongoDbLogo = devicon("mongodb")
export const SupabaseLogo = devicon("supabase")
export const FlutterLogo = devicon("flutter")
export const DartLogo = devicon("dart")
export const FirebaseLogo = devicon("firebase")
export const DockerLogo = devicon("docker")
export const FigmaLogo = devicon("figma")
export const PremiereProLogo = devicon("premierepro")
export const IllustratorLogo = devicon("illustrator")
export const CanvaLogo = devicon("canva")
export const GitLogo = devicon("git")
export const VsCodeLogo = devicon("vscode")
export const IntelliJLogo = devicon("intellij")
export const AndroidStudioLogo = devicon("androidstudio")
