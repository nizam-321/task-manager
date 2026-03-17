const CryptoJS = require('crypto-js');

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default-32-character-key-here!!!';

const encrypt = (text) => {
  if (!text) return text;
  return CryptoJS.AES.encrypt(text.toString(), ENCRYPTION_KEY).toString();
};

const decrypt = (ciphertext) => {
  if (!ciphertext) return ciphertext;
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    return ciphertext;
  }
};

const encryptObject = (obj, fields) => {
  const encrypted = { ...obj };
  fields.forEach(field => {
    if (encrypted[field]) {
      encrypted[field] = encrypt(encrypted[field]);
    }
  });
  return encrypted;
};

const decryptObject = (obj, fields) => {
  const decrypted = { ...obj };
  fields.forEach(field => {
    if (decrypted[field]) {
      decrypted[field] = decrypt(decrypted[field]);
    }
  });
  return decrypted;
};

module.exports = { encrypt, decrypt, encryptObject, decryptObject };


