import type { NextApiRequest, NextApiResponse } from 'next';
import mockCourses from '../../../data/mockCourses';


export default function handler(req: NextApiRequest, res: NextApiResponse) {
const { slug } = req.query;
const course = mockCourses.find(c => c.slug === slug);
if (!course) return res.status(404).json({ message: 'Not found' });
res.status(200).json(course);
}