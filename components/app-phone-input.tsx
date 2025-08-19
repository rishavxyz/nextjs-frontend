import { PhoneInput, type PhoneInputProps } from "./phone-input";

interface AppPhoneInput extends PhoneInputProps {
  onEnter?: () => void;
  onChange?: (value: string) => void;
}

export function AppPhoneInput({
  defaultCountry,
  international,
  onEnter,
  onChange,
}: AppPhoneInput) {
  return (
    <PhoneInput
      onChange={onChange ? (v) => onChange(v) : undefined}
      international={international}
      defaultCountry={defaultCountry ?? "IN"}
      autoFocus
      onKeyDown={
        onEnter
          ? ({ key }) => {
            if (key.toLowerCase() === "enter") {
              onEnter();
            }
          }
          : undefined
      }
    />
  );
}
