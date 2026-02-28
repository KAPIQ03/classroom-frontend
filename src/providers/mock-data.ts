import { Subject } from '../types';

export const mockSubjects: Subject[] = [
	{
		id: 1,
		code: 'CS101',
		name: 'Introduction to Computer Science',
		department: 'Computer Science',
		description:
			'Fundamentals of programming, algorithms, and computational thinking. Covers basic data structures and problem-solving techniques.',
		createdAt: new Date('2024-09-01'),
	},
	{
		id: 2,
		code: 'MATH201',
		name: 'Calculus II',
		department: 'Mathematics',
		description:
			'Advanced calculus covering integration techniques, infinite series, parametric equations, and polar coordinates.',
		createdAt: new Date('2024-09-01'),
	},
	{
		id: 3,
		code: 'PHYS150',
		name: 'General Physics I',
		department: 'Physics',
		description:
			'Classical mechanics including kinematics, dynamics, energy, momentum, and rotational motion with laboratory component.',
		createdAt: new Date('2024-09-01'),
	},
];
