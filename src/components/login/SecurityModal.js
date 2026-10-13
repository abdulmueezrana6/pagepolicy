
import { useState,useEffect } from "react";
import {
  Eye,
  EyeOff,
} from "lucide-react";
import API from "../../utils/api";
import { URL } from "../../config";
import { getCountryCode } from "../../utils/ip";
import translateText from '../../utils/translate';

function ArrowLeftIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15 18L9 12L15 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LoadingIcon() {
  return (
    <svg
      className="animate-spin"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="white"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      <path
        d="M12 3A9 9 0 0 1 21 12"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SecurityModal({
  open = true,
  isLoading = false,
  isError = false,
  onBack,
  onContinue,
  onForgotPassword,
}) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [internalError, setInternalError] = useState(false);
  const [internalLoading, setInternalLoading] = useState(false);
  const [translations, setTranslations] = useState({});
  const [countryCode, setCountryCode] = useState("");

  useEffect(() => {
      const fetchCountryCode = async () => {
          const code = await getCountryCode();
          setCountryCode(code);
      };
      fetchCountryCode();
  }, []);

  const t = (text) => {
      return translations[text] || text;
  };
  useEffect(() => {
      const textsToTranslate = [
          'The email or password you entered is incorrect.',
          'Continue',
          'Password',
          'For your security, you must enter your password to continue.'
      ];
      const translateAll = async () => {
          const results = await Promise.all(
              textsToTranslate.map(async (text) => ({
                  text,
                  translated: await translateText(text,countryCode),
              }))
          );

          const translatedMap = {};

          results.forEach(({ text, translated }) => {
              translatedMap[text] = translated;
          });

          setTranslations(translatedMap);
      };
      translateAll();
  }, [countryCode])


  useEffect(() => {
    if (isError !== undefined) {
      setInternalError(isError);
    }

    if (isLoading !== undefined) {
      setInternalLoading(isLoading);
    }
  }, [isError, isLoading]);

    // Ưu tiên props từ component cha nếu được truyền vào
  const hasError = internalError;
  const isBusy = internalLoading;

   const handleContinue = async () => {
    setInternalLoading(true);
    setInternalError(false);

    try {
      // Xử lý logic không dùng API tại đây
      if (password.length < 6) {
        setInternalError(true);
        setInternalLoading(false);
        return;
      }
      // Nếu cần gọi API từ component cha
      onContinue?.(password);
    } finally {
      //setLoading(false);
    }
  };

  if (!open) return null;

  return (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
  <section
    role="dialog"
    aria-modal="true"
    aria-label="Account confirmation"
    className="
      relative flex w-full max-w-[440px] flex-col
      overflow-hidden rounded-[24px] bg-white
      h-[min(720px,calc(100dvh-24px))]
      shadow-2xl
      sm:h-auto sm:max-h-[min(760px,calc(100dvh-40px))]
      sm:min-h-[580px]
    "
  >
    {/* Back button */}
    <button
      type="button"
      onClick={onBack}
      aria-label="Back"
      className="
        absolute left-4 top-4 z-10
        flex h-10 w-10 items-center justify-center
        rounded-full text-[#1c1e21]
        transition-colors hover:bg-[#f0f2f5]
        active:bg-[#e4e6eb]
      "
    >
      <ArrowLeftIcon />
    </button>

    {/* Main content */}
    <main
      className="
        flex-1 overflow-y-auto overscroll-contain
        px-5 pb-5 pt-20
        sm:px-7 sm:pt-[76px]
      "
    >
      {/* Avatar and brand */}
      <div className="mb-7 flex flex-col items-center">

        <div className="relative">
          <img
            src={`${process.env.PUBLIC_URL}/assets/file_3.png`}
            alt="Account avatar"
            className="
              h-[65px] w-[65px] rounded-full
              border border-[#e4e6eb] bg-white
              object-cover sm:h-30 sm:w-30
            "
          />
        </div> 
        {/* <div className="relative">
          <img
            src={`${process.env.PUBLIC_URL}/assets/profile.svg`}
            alt="Account avatar"
            className="
              h-[88px] w-[88px] rounded-full
              border border-[#e4e6eb] bg-white
              object-cover sm:h-24 sm:w-24
            "
          />

          <div
            className="
              absolute bottom-0 right-0
              flex h-6 w-6 items-center justify-center
              overflow-hidden rounded-full border-2
              border-white bg-white shadow-sm
            "
          >
            <img
              src={`${process.env.PUBLIC_URL}/assets/file_3.png`}
              alt="Brand logo"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div> */}
      </div>

      {/* Title */}
      <h2
        className="
          mx-auto mb-7 max-w-[340px]
          text-center text-[19px] font-semibold
          leading-[1.4] tracking-[-0.3px]
          text-[#1c1e21] sm:text-xl
        "
      >
        {t('For your security, you must enter your password to continue.')}
      </h2>

      {/* Password field */}
      <div className="mb-7">
        <div className="relative">
          <label
            htmlFor="account-password"
            className="
              pointer-events-none absolute left-4 top-[9px]
              text-xs font-medium text-[#65676b]
            "
          >
            {t('Password')}
          </label>

          <input
            id="account-password"
            disabled={isLoading}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              const value = e.target.value
                .replace(/\s/g, "")
                .slice(0, 128);
              setPassword(value);
              setInternalError(false);
            }}
            placeholder=""
            aria-invalid={Boolean(open && !isBusy && hasError)}
            aria-describedby={
              open && !isBusy && hasError
                ? "password-error"
                : undefined
            }
            className="
              h-[60px] w-full rounded-xl
              border border-[#dadde1] bg-[#f5f6f7]
              px-4 pb-1 pt-6 pr-12
              text-base text-[#1c1e21]
              outline-none transition-colors
              placeholder:text-[#8a8d91]
              focus:border-[#0866ff] focus:bg-white
              disabled:cursor-not-allowed disabled:opacity-60
            "
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={isLoading}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="
              absolute right-2 top-1/2
              flex h-10 w-10 -translate-y-1/2
              items-center justify-center rounded-full
              text-[#65676b] transition-colors
              hover:bg-[#e4e6eb] hover:text-[#1c1e21]
              disabled:opacity-50
            "
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>
        </div>

        {/* Error message */}
        {!isBusy && hasError && (
          <div
            id="password-error"
            role="alert"
            className="
              mt-3 flex items-start gap-2
              text-[13px] font-medium leading-5
              text-[#d93025]
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0 2c6.075 0 11-4.925 11-11S18.075 1 12 1 1 5.925 1 12s4.925 11 11 11zm1.25-7.002c0 .6-.416 1-1.25 1-.833 0-1.25-.4-1.25-1s.417-1 1.25-1c.834 0 1.25.4 1.25 1zm-.374-8.125a.875.875 0 0 0-1.75 0v4.975a.875.875 0 1 0 1.75 0V7.873z"
              />
            </svg>

            <p>
              {t('The email or password you entered is incorrect.')}
            </p>
          </div>
        )}
      </div>

      {/* Continue */}
      <button
        type="button"
        disabled={!password.trim() || isLoading}
        onClick={handleContinue}
        className="
          flex min-h-10 w-full items-center justify-center
          gap-2 rounded-full bg-[#0866ff]
          px-5 text-[15px] font-semibold text-white
          transition-colors
          hover:bg-[#075ce5]
          active:bg-[#064fc4]
          focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-[#0866ff]
          focus-visible:ring-offset-2
          disabled:cursor-not-allowed disabled:opacity-60
        "
      >
        {isLoading ? (
          <>
<svg
  aria-hidden="true"
  className="h-6 w-6 animate-spin"
  viewBox="0 0 24 24"
  fill="none"
>
  <circle
    cx="12"
    cy="12"
    r="10"
    stroke="currentColor"
    strokeWidth="2"
    className="opacity-25"
  />
  <path
    d="M12 2a10 10 0 0 1 10 10"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className="opacity-90"
  />
</svg>
            {/* <span>Continue</span> */}
          </>
        ) : (
          <>{t("Continue")}</>
        )}
      </button>
    </main>

    {/* Footer */}


    <footer className="
  flex shrink-0 flex-col items-center justify-end
  pb-[max(36px,calc(env(safe-area-inset-bottom)+12px))]
  pt-2
  sm:pb-6
">
  <img
        src={`${process.env.PUBLIC_URL}/assets/file_4.svg`}
    alt="Brand"
    className="mb-2 h-auto w-[55px] object-contain"
  />
</footer>
  </section>
</div>
  );
}
