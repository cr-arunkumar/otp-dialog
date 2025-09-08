"use client";

import {
  ArrowLeftRight,
  CheckCircle2,
  ClipboardCheck,
  Focus,
  Hash,
  Keyboard,
  Loader2,
  Timer,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { Otp } from "./otp";

export const MyOtp = () => {
  const [status, setStatus] = useState<
    "idle" | "verifying" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string>("");
  const [lastOtp, setLastOtp] = useState<string>("");

  const expectedOtp = "123456";

  const handleOtpComplete = async (otp: string) => {
    setStatus("verifying");
    setMessage("");

    await new Promise((res) => setTimeout(res, 800));

    if (otp === expectedOtp) {
      setStatus("success");
      setLastOtp(otp);
      setMessage("OTP verified successfully.");
    } else {
      setStatus("error");
      setMessage("Invalid code. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Gradient border and glow */}
      <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-xl">
        <div className="rounded-2xl bg-white/90 backdrop-blur p-8 min-h-[440px]">
          {/* Accessible live region for status updates */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {status === "verifying" && "Verifying code"}
            {status === "success" && "OTP verification successful"}
            {status === "error" && "OTP verification failed"}
          </div>
          <div className="text-center mb-7">
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Verify OTP
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Enter the 6-digit code we sent to your device
            </p>
            {/* Sample OTP hint */}
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50/80 px-3.5 py-1.5 text-xs text-gray-700 shadow-sm">
              <Hash className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Sample code:
                <strong className="ml-1 tracking-widest">{expectedOtp}</strong>
              </span>
            </div>
          </div>

          {/* Status banners */}
          {status === "verifying" && (
            // biome-ignore lint/a11y/useSemanticElements: <explanation>
            <div
              className="mb-4 flex items-center gap-2 rounded-lg border border-blue-200/80 bg-blue-50 px-3 py-2 text-blue-800"
              role="status"
            >
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span className="text-sm">Verifying…</span>
            </div>
          )}
          {status === "success" && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50 px-3 py-2 text-emerald-800">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm">
                {message}{" "}
                {lastOtp && <strong className="ml-1">Code: {lastOtp}</strong>}
              </span>
            </div>
          )}
          {status === "error" && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200/80 bg-red-50 px-3 py-2 text-red-800">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm">{message}</span>
            </div>
          )}

          <div className="flex flex-col items-center gap-7">
            <Otp
              otpLength={6}
              onComplete={handleOtpComplete}
              enableAutoSubmit={true}
              autoSubmitDelay={500}
            />

            {/* Feature list describing OTP component capabilities */}
            <div className="w-full">
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                Features
              </h2>
              <ul className="grid grid-cols-1 gap-2 text-sm text-gray-700 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <Focus className="h-4 w-4 text-gray-500" aria-hidden="true" />
                  Auto-focus on first input
                </li>
                <li className="flex items-center gap-2">
                  <ArrowLeftRight
                    className="h-4 w-4 text-gray-500"
                    aria-hidden="true"
                  />
                  Auto-advance on digit
                </li>
                <li className="flex items-center gap-2">
                  <Keyboard
                    className="h-4 w-4 text-gray-500"
                    aria-hidden="true"
                  />
                  Backspace & arrow key navigation
                </li>
                <li className="flex items-center gap-2">
                  <ClipboardCheck
                    className="h-4 w-4 text-gray-500"
                    aria-hidden="true"
                  />
                  Smart paste across fields
                </li>
                <li className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-gray-500" aria-hidden="true" />
                  Auto-submit after completion
                </li>
                <li className="flex items-center gap-2">
                  <Hash className="h-4 w-4 text-gray-500" aria-hidden="true" />
                  Numeric-only inputs
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* subtle glow */}
        <div className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-2xl" />
      </div>
    </div>
  );
};
