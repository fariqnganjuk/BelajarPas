export function validateName(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    return 'Siapa nama panggilanmu? (2-50 karakter ya)';
  }
  if (trimmed.length < 2) {
    return 'Kepanjangan dikit dong, minimal 2 huruf.';
  }
  if (trimmed.length > 50) {
    return 'Wah, kepanjangan! Maksimal 50 karakter saja.';
  }
  return '';
}

export function validateEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email wajib diisi supaya hasilmu tercatat aman.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return 'Format email belum pas (contoh: budi@sekolah.com).';
  }
  return '';
}
