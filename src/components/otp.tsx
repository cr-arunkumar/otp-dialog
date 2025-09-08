import type { FC } from "react";
import { useOtp } from "@/hooks/useOtp";
import { OtpInput } from "./otp-input";

export interface IOtpProps {
  otpLength: number;
  onComplete: (otp: string) => void;
  enableAutoSubmit?: boolean;
  autoSubmitDelay?: number;
}

export const Otp: FC<IOtpProps> = ({
  otpLength,
  onComplete,
  enableAutoSubmit = false,
  autoSubmitDelay = 1000,
}) => {
  const {
    otpInputArr,
    handleOtpChange,
    handleKeyDown,
    handlePaste,
    otpInputRefs,
  } = useOtp({
    otpLength,
    onComplete,
    enableAutoSubmit,
    autoSubmitDelay,
  });
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="flex gap-3">
          {otpInputArr.map((otpInput, index) => (
            <OtpInput
              // biome-ignore lint/suspicious/noArrayIndexKey: doesn't cause issue
              key={index}
              inputMode="numeric"
              className="w-14 h-14 md:w-16 md:h-16 text-center rounded-xl border-2 border-gray-200 bg-white shadow-sm text-lg font-semibold tracking-[0.35em] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-colors hover:border-gray-300"
              pattern="[0-9]"
              maxLength={1}
              aria-label={`OTP input ${index + 1}`}
              aria-required={true}
              value={otpInput}
              onChange={(event) => handleOtpChange(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onPaste={(event) => handlePaste(index, event)}
              ref={(input) => {
                if (input) {
                  otpInputRefs.current[index] = input;
                }
              }}
            />
          ))}
        </div>
      </div>{" "}
    </>
  );
};
