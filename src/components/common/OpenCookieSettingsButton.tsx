"use client";

export function OpenCookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("its-open-cookie-settings"))}
      className="px-5 py-2.5 bg-[#00747a] hover:bg-[#005f64] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
    >
      Open cookie settings
    </button>
  );
}
