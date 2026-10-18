import { useTheme } from "../state/ThemeContext";

/** On/off switch for Halloween mode. Has its own dark pill so it reads on any surface. */
export default function ThemeSwitch({ compact = false }: { compact?: boolean }) {
  const { isHalloween, toggleHalloween } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isHalloween}
      onClick={toggleHalloween}
      title={isHalloween ? "Halloween theme: on" : "Halloween theme: off"}
      className="inline-flex h-[30px] flex-none items-center gap-2 rounded-full bg-bar px-2.5 text-[12px] text-titletext ring-1 ring-white/15 hover:ring-white/40"
    >
      <span aria-hidden="true">🎃</span>
      <span className={compact ? "sr-only" : "hidden sm:inline"}>Halloween</span>
      <span
        aria-hidden="true"
        className={[
          "relative h-[18px] w-[32px] rounded-full transition-colors",
          isHalloween ? "bg-[#ff7a1a]" : "bg-white/25",
        ].join(" ")}
      >
        <span
          className={[
            "absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow transition-[left]",
            isHalloween ? "left-[16px]" : "left-[2px]",
          ].join(" ")}
        />
      </span>
      <span className="sr-only">{isHalloween ? "on" : "off"}</span>
    </button>
  );
}
