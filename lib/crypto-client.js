import CryptoJS from "crypto-js";

const base64Key = process.env.NEXT_PUBLIC_ENC_KEY || "";
const base64Iv = process.env.NEXT_PUBLIC_IV || "";

const key = CryptoJS.enc.Base64.parse(base64Key);
const iv = CryptoJS.enc.Base64.parse(base64Iv);

export const encrypt = (plaintext) => {
  const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.toString(); // Base64 ciphertext
};

export const decrypt = (ciphertext) => {
  const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return decrypted.toString(CryptoJS.enc.Utf8);
};
