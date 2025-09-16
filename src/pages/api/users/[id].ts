import { NextApiRequest, NextApiResponse } from 'next';
import userData from '@/data/user.json';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (id === '1') {
    res.status(200).json(userData);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
}
