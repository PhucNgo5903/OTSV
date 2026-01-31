import type { NextApiRequest, NextApiResponse } from 'next';
import mockCourses from '../../../data/mockCourses';


export default function handler(req: NextApiRequest, res: NextApiResponse) {
// Simple search / filter via query params
const q = (req.query.q as string) || '';
const category = (req.query.category as string) || '';


let list = mockCourses;
if (q) list = list.filter(c => c.title.toLowerCase().includes(q.toLowerCase()) || c.shortDesc.toLowerCase().includes(q.toLowerCase()));
if (category) {
  list = list.filter(c => c.category.toLowerCase().includes(category.toLowerCase()));
}


res.status(200).json(list);
}