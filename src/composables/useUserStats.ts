import type { RawUser, User } from '../types/user';

// Mengubah data mentah dari API menjadi format yang siap dipakai di tampilan
export function mapRawUserToUser(raw: RawUser): User {
  const fullName = `${raw.name.first} ${raw.name.last}`;
  const address = `${raw.location.street.name} ${raw.location.street.number}, ${raw.location.city}, ${raw.location.country}`;

  return {
    fullName,
    email: raw.email,
    age: raw.dob.age,
    gender: raw.gender,
    nationality: raw.nat,
    address,
    avatar: raw.picture.thumbnail,
    membershipYears: calculateMembershipYears(raw.registered.date),
  };
}

// Menghitung lama membership dari registration date sampai hari ini (dalam tahun)
export function calculateMembershipYears(registeredDate: string): number {
  const registered = new Date(registeredDate);
  const now = new Date();

  let years = now.getFullYear() - registered.getFullYear();

  // Koreksi jika belum lewat tanggal ulang tahun membership di tahun ini
  const hasNotReachedAnniversary =
    now.getMonth() < registered.getMonth() ||
    (now.getMonth() === registered.getMonth() && now.getDate() < registered.getDate());

  if (hasNotReachedAnniversary) {
    years -= 1;
  }

  return years;
}

// Menghitung jumlah nationality yang berbeda (unik) dari daftar user
export function countDifferentNationalities(users: User[]): number {
  const uniqueNationalities = new Set(users.map((user) => user.nationality));
  return uniqueNationalities.size;
}

// Menentukan gender yang paling banyak muncul
export function getMostCommonGender(users: User[]): 'male' | 'female' {
  const maleCount = users.filter((user) => user.gender === 'male').length;
  const femaleCount = users.filter((user) => user.gender === 'female').length;

  return maleCount >= femaleCount ? 'male' : 'female';
}

// Menghitung rata-rata umur, dibulatkan tanpa desimal
export function getAverageAge(users: User[]): number {
  if (users.length === 0) return 0;
  const totalAge = users.reduce((sum, user) => sum + user.age, 0);
  return Math.round(totalAge / users.length);
}

// Menghitung rata-rata lama membership (tahun), dibulatkan tanpa desimal
export function getAverageMembership(users: User[]): number {
  if (users.length === 0) return 0;
  const totalYears = users.reduce((sum, user) => sum + user.membershipYears, 0);
  return Math.round(totalYears / users.length);
}

// Composable utama: menggabungkan semua kalkulasi statistik dari daftar user
export function useUserStats(users: User[]) {
  return {
    differentNationalities: countDifferentNationalities(users),
    mostCommonGender: getMostCommonGender(users),
    averageAge: getAverageAge(users),
    averageMembership: getAverageMembership(users),
  };
}