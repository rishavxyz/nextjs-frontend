"use client";

import { TokenContext } from "@/context/token-prodiver";
import { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { AppDialog } from "./app-dialog";
import {
  type Country,
  formatPhoneNumber,
  getCountryCallingCode,
  isValidPhoneNumber,
} from "react-phone-number-input";
import { AppPhoneInput } from "./app-phone-input";
import { auth } from "@/lib/server";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { slog } from "@/lib/utils";
import { CountdownTimer } from "./countdown";
import { toast } from "sonner";
import { useUser } from "@/hooks/";
import { useRouter } from "next/navigation";

export function UserBlock() {
  const [otpExpirationTime, setOtpExpirationTime] = useState("");
  const [otpError, setOtpError] = useState("");
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [openModal, setOpenModal] = useState(true);
  const [params, setParams] = useState({
    country_code: "",
    phone_number: "",
  });
  const [ipDetails, setIpDetails] = useState<{
    ip: string;
    city: string;
    country_name: string;
    country_code: string;
    latitude: number;
    longitude: number;
  }>();

  const { user, setUser } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isPhoneModalOpen) return;
    fetch(process.env.NEXT_PUBLIC_IP_URL ?? "")
      .then(async (res) => await res.json())
      .then((res) => {
        slog("I", "ip details:", res);
        setIpDetails(res);
      })
      .catch((error) => {
        slog("E", "cannot fetch ip details", error);
      });
  }, [isPhoneModalOpen]);

  const getOtpByPhonenumber = (data: typeof params) => {
    auth
      .getOtpByPhonenumber(data)
      .then((res) => {
        if (res.status != 1) {
          slog("E", res);
          toast.error(res.message);
          return;
        }
        setOtpExpirationTime(res.otp_expires);
      })
      .catch((error) => {
        slog("E", "getOtpByPhoneNumber", error);
      });
  };
  const verifyOtp = (otp: string) => {
    if (!ipDetails) return;
    auth
      .verifyVisitorsOtp({
        otp: otp,
        phone_number: params.phone_number,
        country_code: params.country_code,
        ip_address: ipDetails.ip,
        country: ipDetails.country_name,
        city: ipDetails.city,
        latitude: ipDetails.latitude,
        longitude: ipDetails.longitude,
      })
      .then((res) => {
        if (res.status != 1) {
          setOtpError(res.message);
          toast.error(res.message);
          return;
        }
        setUser(res.data);
        if (!res.data.visitorDetails.date_of_birth) {
          setIsNewUser(true);
          router.push("/profile/edit");
          setOpenModal(false);
        }
      })
      .catch((error) => {
        slog("E", "verify otp", error);
      });
  };

  if (!user) {
    return (
      <AppDialog
        open={openModal}
        onOpenChange={setOpenModal}
        className="text-center"
        trigger={<Button>Log In</Button>}
        title={otpExpirationTime ? "Verify OTP" : "Log In"}
        description={
          otpExpirationTime ? (
            <>
              <p>Welcome to Playzhub,</p>
              <p>Unleash the Fun, Win Big!</p>
            </>
          ) : (
            <>
              <p>Otp succesfully sent via SMS.</p>
            </>
          )
        }
      >
        {!otpExpirationTime ? (
          <PhoneModal
            onSubmit={(data) => {
              getOtpByPhonenumber(data);
              setParams(data);
            }}
            onOpenChange={setIsPhoneModalOpen}
          />
        ) : (
          <OtpVerifyModal
            duration={otpExpirationTime}
            onResend={() => {
              setOtpExpirationTime("");
              getOtpByPhonenumber(params);
            }}
            onOtpExpired={(isOtpExpired) => {
              if (isOtpExpired) {
                setOtpExpirationTime("");
              }
            }}
            onSubmit={verifyOtp}
          />
        )}
      </AppDialog>
    );
  }

  return (
    <Avatar>
      <AvatarImage src="" />
      <AvatarFallback>{user.visitorDetails.full_name[0]}</AvatarFallback>
    </Avatar>
  );
}

interface PhoneModalProps {
  onSuccess?: (otpExpirationTime: string) => void;
  onSubmit?: (params: { country_code: string; phone_number: string }) => void;
  onOpenChange?: (b: boolean) => void;
}
const PhoneModal: React.FC<PhoneModalProps> = ({ onOpenChange, onSubmit }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [country, setCountry] = useState<Country>();
  const [otpError, setOtpError] = useState("");
  const [ipDetails, setIpDetails] = useState<{
    ip: string;
    city: string;
    country_name: string;
    country_code: string;
    latitude: number;
    longitude: number;
  }>();

  useEffect(() => {
    if (onOpenChange) onOpenChange(true);

    return () => {
      if (onOpenChange) onOpenChange(false);
    };
  }, []);

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_IP_URL ?? "")
      .then(async (res) => await res.json())
      .then((res) => {
        slog("I", "ip details:", res);
        setIpDetails(res);
      })
      .catch((error) => {
        slog("E", "cannot fetch ip details", error);
      });
  }, []);

  useEffect(() => {
    if (ipDetails) {
      setCountry(ipDetails.country_code as Country);
    }
  }, [ipDetails]);

  const submit = () => {
    if (!isValidPhoneNumber(phoneNumber)) {
      setOtpError("Invalid Phone Number");
      return;
    }
    if (onSubmit) {
      onSubmit({
        phone_number: formatPhoneNumber(phoneNumber).replace(/\D/g, ""),
        country_code: "+" + getCountryCallingCode(country!),
      });
    }
  };

  return (
    <>
      <AppPhoneInput
        value={phoneNumber}
        onChange={setPhoneNumber}
        onEnter={submit}
        onCountryChange={(country) => {
          if (country) setCountry(country);
        }}
        international
        defaultCountry={country}
      />
      {otpError && (
        <p className="text-sm text-red-400 text-center">{otpError}</p>
      )}
      <div className="grid gap-4 w-32 mx-auto">
        <Button onClick={submit}>Login</Button>
        <span className="text-center text-sm opacity-50">OR</span>
        <Button variant="outline" onClick={undefined}>
          Continue as Guest
        </Button>
      </div>
    </>
  );
};

interface OtpVerifyProps {
  onSuccess?: (otpExpirationTime: string) => void;
  duration: string;
  onResend: () => void;
  onOtpExpired: (b: boolean) => void;
  onSubmit: (otp: string) => void;
}
const OtpVerifyModal: React.FC<OtpVerifyProps> = ({
  onSuccess,
  onResend,
  onOtpExpired,
  duration,
  onSubmit,
}) => {
  const [expired, setIsExpired] = useState(false);

  useEffect(() => {
    if (expired) {
      onOtpExpired(true);
    }
  }, [expired]);

  function verifyOtp(otp: string) {}

  return (
    <>
      <InputOTP
        maxLength={4}
        pattern={REGEXP_ONLY_DIGITS}
        onChange={(otp) => {
          if (otp.length == 4) onSubmit(otp);
        }}
        autoFocus
      >
        <div className="mx-auto">
          <div className="flex gap-2 justify-center">
            <InputOTPGroup className="w-min mx-auto">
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
      <div className="grid items-center gap-1">
        <p className="text-sm">Didn&apos;t receive code? </p>

        {expired ? (
          <Button variant="link" onClick={onResend}>
            Resend OTP
          </Button>
        ) : (
          <p className="text-sm opacity-75">
            Resend In
            <span className="text-primary font-medium ps-1">
              <CountdownTimer
                durationISO={duration}
                onComplete={() => setIsExpired(true)}
              />
            </span>
          </p>
        )}
      </div>
    </>
  );
};
