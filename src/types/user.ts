// Tipe data mentah dari API randomuser.me
export interface RawUser {
  gender: 'male' | 'female';
  name: {
    title: string;
    first: string;
    last: string;
  };
  location: {
    street: {
      number: number;
      name: string;
    };
    city: string;
    state: string;
    country: string;
  };
  email: string;
  dob: {
    date: string;
    age: number;
  };
  registered: {
    date: string;
    age: number;
  };
  phone: string;
  cell: string;
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  nat: string; // kode nationality, contoh: "FR", "GB", "US"
}

// Tipe data user yang sudah diolah, dipakai di tampilan (view)
export interface User {
  fullName: string;
  email: string;
  age: number;
  gender: 'male' | 'female';
  nationality: string;
  address: string;
  avatar: string;
  membershipYears: number;
}