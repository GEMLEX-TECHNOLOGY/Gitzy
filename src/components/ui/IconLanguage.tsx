// 1. Movemos el mapeo fuera del componente para que no se recree en cada render
const LANGUAGE_ICONS: Record<string, string> = {
  javascript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  typescript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "c++":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  "c#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  ruby: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
  go: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
  php: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  swift:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
  kotlin:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  rust: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg",
  dart: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
  scala:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scala/scala-original.svg",
  lua: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/lua/lua-original.svg",
};

export const IconLanguage = ({ language }: { language: string }) => {
  const normalizedLang = language?.toLowerCase().trim();
  const iconUrl = LANGUAGE_ICONS[normalizedLang];

  return (
    <div className="flex items-center gap-2">
      {iconUrl ? (
        <img
          src={iconUrl}
          alt={`${language} icon`}
          className="w-4 h-4 object-contain"
          loading="lazy"
        />
      ) : null}
      <span className="text-[13px] text-[#616161] dark:text-[#969696] font-medium">
        {language}
      </span>
    </div>
  );
};
