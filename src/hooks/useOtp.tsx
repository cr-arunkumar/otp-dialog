import { useEffect, useRef, useState } from "react";
import type { IOtpProps } from "@/components/otp";
import { isValidDigit } from "@/utils";

interface IuseOtp extends Omit<IOtpProps, "otpFooter" | "otpHeader"> {}
export const useOtp = ({
  otpLength,
  onComplete,
  enableAutoSubmit,
  autoSubmitDelay,
}: IuseOtp) => {
  const [otpInputArr, setOtpInputArr] = useState<string[]>(
    Array.from({ length: otpLength }, () => ""),
  );
  const otpInputRefs = useRef<HTMLInputElement[]>([]);

  const focusInput = (refArr: typeof otpInputRefs, index: number) => {
    refArr.current[index]?.focus();
  };

  const handleOtpChange = (index: number, input: string) => {
    if (!isValidDigit(input)) return;
    const newOtpInputArr = [...otpInputArr];
    newOtpInputArr[index] = input.slice(-1);

    setOtpInputArr(newOtpInputArr);
    if (newOtpInputArr[index] && index < otpLength - 1) {
      focusInput(otpInputRefs, index + 1);
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    const { key, currentTarget } = event;

    switch (key) {
      case "Backspace":
        if (!currentTarget.value && index > 0) {
          focusInput(otpInputRefs, index - 1);
        }
        break;
      case "ArrowLeft":
        if (index > 0) {
          focusInput(otpInputRefs, index - 1);
        }
        break;
      case "ArrowRight":
        if (index < otpLength - 1) {
          focusInput(otpInputRefs, index + 1);
        }
        break;
      default:
        break;
    }
  };

  const handlePaste = (
    _index: number,
    event: React.ClipboardEvent<HTMLInputElement>,
  ) => {
    const pastedData = event.clipboardData?.getData("text");
    if (!pastedData) return;
    let numericPastedData = "";

    for (let i = 0; i < pastedData.length; i++) {
      if (isValidDigit(pastedData[i])) {
        numericPastedData += pastedData[i];
      }
    }
    const digitsToFill = numericPastedData.slice(0, otpLength);
    const newOtpInputArr = [...otpInputArr];
    for (let i = 0; i < digitsToFill.length; i++) {
      newOtpInputArr[i] = digitsToFill[i];
      if (newOtpInputArr[i] && i < otpLength - 1) {
        focusInput(otpInputRefs, i + 1);
      }
    }
    setOtpInputArr(newOtpInputArr);
  };

  useEffect(() => {
    //lets apply the focus on the first input
    focusInput(otpInputRefs, 0);
  }, []);

  useEffect(() => {
    const isComplete = otpInputArr.every((digit) => digit !== "");
    let timer: NodeJS.Timeout;

    if (isComplete) {
      timer = setTimeout(() => {
        onComplete(otpInputArr.join(""));
        setOtpInputArr(new Array(otpLength).fill(""));
        focusInput(otpInputRefs, 0);
      }, autoSubmitDelay);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [otpInputArr, onComplete, otpLength]);
  return {
    otpLength,
    onComplete,
    enableAutoSubmit,
    autoSubmitDelay,
    otpInputArr,
    handleOtpChange,
    handleKeyDown,
    handlePaste,
    otpInputRefs,
  };
};
