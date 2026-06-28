import axios from 'axios';
import type { RawUser } from '../types/user';

const BASE_URL = 'https://randomuser.me/api/';

interface RandomUserResponse {
  results: RawUser[];
}

// Mengambil 25 data user dari API randomuser.me
export async function fetchUsers(count: number = 25): Promise<RawUser[]> {
  const response = await axios.get<RandomUserResponse>(BASE_URL, {
    params: {
      results: count,
    },
  });

  return response.data.results;
}