"use client"

import { useEffect, useState } from "react"
import { AppPhoneInput } from "./app-phone-input"
import { Button } from "./ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog"
import { slog } from "@/lib/utils"
import { auth } from "@/lib/server"
import { toast } from "sonner"
import { useToken, useUser } from "@/hooks"
import { Loader2Icon } from "lucide-react"
import {
  Country,
  isValidPhoneNumber,
  parsePhoneNumber,
} from "react-phone-number-input"
import useSWR from "swr"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { CountdownTimer } from "./countdown"

interface IPDetails {
  ip: string
  city: string
  country_name: string
  country_code: Country
  country_calling_code: string
  latitude: number
  longitude: number
}

interface OtpVerifyResponse {
  readonly otp_expires: string | Date | null
  readonly country_code: string
  readonly phone_number: string
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function LoginPpoupBtn(props: {
  readonly children: React.ReactNode
}) {
  const [openDialog, setOpenDialog] = useState(false)

  const [otpResponse, setOtpResponse] = useState<OtpVerifyResponse | null>(null)
  const [shouldResendOTP, setShouldResendOTP] = useState(false)
  const [otpValue, setOtpValue] = useState("")
  const [shouldDisable, setShouldDisable] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const { setToken } = useToken()
  const { setUser } = useUser()
  const { data } = useSWR<IPDetails>("https://ipapi.co/json", fetcher)

  const verifyOtp = () => {
    if (otpValue.length !== 4) {
      setShouldDisable(true)
      return
    }

    if (otpResponse == null) {
      toast.error("Please request an OTP first", {
        description: "This OTP is now expired since the time has passed.",
      })
      return
    }

    const ipDetails = {
      city: data?.city ?? "",
      country_code: data?.country_calling_code ?? "",
      country_name: data?.country_name ?? "",
      ip: data?.ip ?? "",
      latitude: data?.latitude ?? 0,
      longitude: data?.longitude ?? 0,
    } as IPDetails

    setIsLoading(true)
    auth
      .verifyVisitorsOtp({
        ...ipDetails,
        otp: otpValue,
        country_code: otpResponse.country_code,
        phone_number: otpResponse.phone_number,
      })
      .then((res) => {
        slog("I", "OTP verification response:", res)
        if (res.status !== 1) {
          toast.error(res.message)
          return
        }

        setToken(res.token)
        setUser({
          country: res.data.country,
          created_at: res.data.created_at,
          profile_completion_percentage: res.data.profile_completion_percentage,
          referral_code: res.data.referral_code,
          signUpBonus: res.data.signUpBonus,
          total_score: res.data.total_score,
          // user meta
          full_name: res.data.visitorDetails.full_name,
          country_code: res.data.visitorDetails.country_code,
          phone_number: res.data.visitorDetails.phone_number,
          avatar_id: res.data.visitorDetails.avatar_id,
          gender: res.data.visitorDetails.gender,
          profile_picture: res.data.visitorDetails.profile_picture,
        })

        setOtpResponse(null)
        setOtpValue("")
        setShouldResendOTP(false)
        setOpenDialog(false)

        toast("Welcome to Playzhub!", {
          description: "You are now logged in.",
          duration: 1e4,
        })
      })
      .catch((err) => {
        slog("E", "Error verifying OTP:", err)
        setShouldDisable(true)
        toast.error("Something Went Wrong", {
          description: "message" in err ? err.message : undefined,
        })
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    if (otpValue.length === 4) {
      setShouldDisable(false)
      verifyOtp()
    } else {
      setShouldDisable(true)
    }
  }, [otpValue])

  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      <DialogTrigger asChild>{props.children}</DialogTrigger>
      <DialogContent className="w-sm">
        <DialogHeader className="items-center">
          <DialogTitle>{otpResponse == null ? "Log In" : "Verify"}</DialogTitle>
          <DialogDescription className="text-center text-pretty">
            {otpResponse == null ? (
              <>
                Welcome to Playzhub,
                <br />
                Unleash the Fun, Win Big!
              </>
            ) : (
              "OTP was sent to the phone number."
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-5">
          {otpResponse == null ? (
            <>
              <OTPButton onVerify={setOtpResponse} data={data} />
              <span className="text-overlay -my-2 text-sm">OR</span>
              <GuestButton setOpenDialog={setOpenDialog} data={data} />
            </>
          ) : (
            <>
              <InputOTP
                maxLength={4}
                pattern={REGEXP_ONLY_DIGITS}
                autoFocus
                onChange={setOtpValue}
              >
                <div className="mx-auto">
                  <div className="flex justify-center gap-2">
                    <InputOTPGroup className="mx-auto w-min">
                      <InputOTPSlot index={0} />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={1} />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                    </InputOTPGroup>
                  </div>
                </div>
              </InputOTP>

              {shouldResendOTP ? (
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => setOtpResponse(null)}
                >
                  Resend
                </Button>
              ) : (
                <p className="text-sm opacity-80">
                  Resend in{" "}
                  <span className="text-primary">
                    <CountdownTimer
                      durationISO={otpResponse.otp_expires as string}
                      onComplete={() => setShouldResendOTP(true)}
                    />
                  </span>
                </p>
              )}

              <Button disabled={shouldDisable || isLoading} onClick={verifyOtp}>
                {isLoading ? (
                  <>
                    <Loader2Icon className="animate-spin" />
                    Please Wait
                  </>
                ) : (
                  "Verify"
                )}
              </Button>
            </>
          )}

          <p className="text-center text-xs text-pretty opacity-80">
            <span className="font-medium">Note:</span> As a guest you are
            agreeing to the{" "}
            <span className="text-primary">Terms & Conditions</span> that you
            are 13+ years of age. To get the advantages and special privilages
            of partcipating in the Weekly Leaderboard Challenges, you need to
            Login.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function OTPButton({
  data,
  onVerify,
}: {
  readonly data?: IPDetails
  readonly onVerify: (data: OtpVerifyResponse | null) => void
}) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [country, setContry] = useState<Country>("IN")
  const [shouldDisable, setShouldDisable] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleGetOTP = () => {
    if (!isValidPhoneNumber(phoneNumber, country)) {
      toast.error("Please enter a valid phone number")
      setShouldDisable(true)
      return
    }

    const numberParser = parsePhoneNumber(phoneNumber, country)

    if (!numberParser) {
      toast.error("Please provide a valid phone number")
      return
    }

    const country_code = "+" + numberParser.countryCallingCode
    const phone_number = numberParser.nationalNumber

    slog(
      "I",
      "Requesting OTP for phone number:",
      country_code,
      "Country code:",
      phone_number,
    )

    setIsLoading(true)
    auth
      .getOtpByPhonenumber({
        country_code,
        phone_number,
      })
      .then((res) => {
        if (res.status != 1) {
          onVerify(null)
          toast.error(res.message)
          return
        }
        slog("I", "data after verifying phone number:", res)
        onVerify({
          otp_expires: res.otp_expires,
          country_code,
          phone_number,
        })
      })
      .catch((err) => {
        onVerify(null)
        slog("E", "Error logging in guest:", err)
        toast.error("Something Went Wrong", {
          description: "message" in err ? err.message : undefined,
        })
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    if (!isValidPhoneNumber(phoneNumber, country)) {
      setShouldDisable(true)
    } else {
      setShouldDisable(false)
    }
  }, [phoneNumber, country])

  return (
    <>
      <AppPhoneInput
        value={phoneNumber}
        onChange={(v) => setPhoneNumber(v)}
        defaultCountry={data?.country_code ?? "IN"}
        onCountryChange={(country) => country && setContry(country)}
        onEnter={handleGetOTP}
        international
      />
      <Button disabled={shouldDisable || isLoading} onClick={handleGetOTP}>
        {isLoading ? (
          <>
            <Loader2Icon className="animate-spin" />
            Please Wait
          </>
        ) : (
          "Get OTP"
        )}
      </Button>
    </>
  )
}

function GuestButton({
  setOpenDialog,
  data,
}: {
  readonly data?: IPDetails
  readonly setOpenDialog: (open: boolean) => void
}) {
  const [isLoading, setIsLoading] = useState(false)

  const { setToken } = useToken()

  const loginGuest = () => {
    const ipDetails = {
      city: data?.city ?? "",
      country_code: data?.country_calling_code ?? "",
      country_name: data?.country_name ?? "",
      ip: data?.ip ?? "",
      latitude: data?.latitude ?? 0,
      longitude: data?.longitude ?? 0,
    } as IPDetails

    setIsLoading(true)

    auth
      .registerOrLoginVisitor(ipDetails)
      .then((res) => {
        slog("I", "LoggedIn guest:", res)

        if (res.status != 1) {
          toast.error("Something Went Wrong", {
            description: "message" in res ? res.message : undefined,
          })
          return
        }
        setToken(res.token)
        setOpenDialog(false)
        toast("Welcome to Playzhub!", {
          description:
            "You are now playing as a guest. Any game score will not be saved.",
          action: {
            label: "Okay",
            onClick: () => null,
          },
          duration: 1e4,
        })
      })
      .catch((err) => {
        slog("E", "Error logging in guest:", err)
        toast.error("Something Went Wrong", {
          description: "message" in err ? err.message : undefined,
        })
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <Button variant="outline" onClick={loginGuest} disabled={isLoading}>
      {isLoading ? (
        <>
          <Loader2Icon className="animate-spin" />
          Please Wait
        </>
      ) : (
        "Continue as Guest"
      )}
    </Button>
  )
}
