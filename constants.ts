import { Department } from './types';

// Mock data to simulate static build-time data
export const DEPARTMENTS: Department[] = [
  {
    id: 'cse',
    name: 'Computer Science & Engineering',
    slug: 'cse',
    heroImage: 'https://picsum.photos/1200/400?grayscale',
    description: 'The Department of Computer Science and Engineering at KL University is dedicated to producing world-class engineers who are poised to tackle the challenges of the digital era. We focus on cutting-edge research in AI, Data Science, and Cyber Security.',
    vision: 'To be a globally recognized center of excellence in computing education and research.',
    mission: [
      'To provide high-quality education in computer science fundamentals and applications.',
      'To foster a culture of innovation and research among students and faculty.',
      'To collaborate with industry to bridge the gap between academia and real-world problems.'
    ],
    hod: {
      name: 'Dr. V. Krishna Reddy',
      message: 'Welcome to the CSE Department. We strive to empower our students with the skills necessary to lead the tech industry.',
      image: 'https://picsum.photos/200/200?random=1'
    },
    faculty: [
      {
        id: 'f1',
        name: 'Dr. A. Sharma',
        designation: 'Professor',
        qualification: 'Ph.D. (IIT Delhi)',
        specialization: 'Artificial Intelligence',
        email: 'asharma@kluniversity.in',
        image: 'https://picsum.photos/150/150?random=2'
      },
      {
        id: 'f2',
        name: 'Dr. B. Lakshmi',
        designation: 'Associate Professor',
        qualification: 'Ph.D. (JNTU)',
        specialization: 'Cloud Computing',
        email: 'lakshmi.b@kluniversity.in',
        image: 'https://picsum.photos/150/150?random=3'
      },
      {
        id: 'f3',
        name: 'Mr. K. Suresh',
        designation: 'Assistant Professor',
        qualification: 'M.Tech',
        specialization: 'Web Technologies',
        email: 'suresh.k@kluniversity.in',
        image: 'https://picsum.photos/150/150?random=4'
      },
      {
        id: 'f4',
        name: 'Dr. P. Verma',
        designation: 'Professor',
        qualification: 'Ph.D. (NIT Warangal)',
        specialization: 'Machine Learning',
        email: 'pverma@kluniversity.in',
        image: 'https://picsum.photos/150/150?random=5'
      },
      {
        id: 'f5',
        name: 'Ms. R. Gupta',
        designation: 'Assistant Professor',
        qualification: 'M.Tech',
        specialization: 'Data Structures',
        email: 'rgupta@kluniversity.in',
        image: 'https://picsum.photos/150/150?random=6'
      }
    ],
    contact: {
      email: 'hod.cse@kluniversity.in',
      phone: '+91 866 2577715',
      location: 'C-Block, 4th Floor, Green Fields, Vaddeswaram'
    }
  },
  {
    id: 'ece',
    name: 'Electronics & Communication',
    slug: 'ece',
    heroImage: 'https://picsum.photos/1200/400?blur=2',
    description: 'The ECE department is a hub of innovation in signal processing, VLSI design, and communication systems. We prepare students for the hardware and embedded systems industry.',
    vision: 'To pioneer advancements in electronics and communication technologies through rigorous academic training.',
    mission: [
      'To impart strong theoretical and practical knowledge in electronics.',
      'To encourage research in IoT and embedded systems.',
      'To develop socially responsible engineers.'
    ],
    hod: {
      name: 'Dr. M. Siva Ganga Prasad',
      message: 'Electronics is the backbone of modern civilization. Join us to build the future of connectivity.',
      image: 'https://picsum.photos/200/200?random=10'
    },
    faculty: [
      {
        id: 'f6',
        name: 'Dr. K. Rao',
        designation: 'Professor',
        qualification: 'Ph.D. (IISc Bangalore)',
        specialization: 'VLSI Design',
        email: 'krao@kluniversity.in',
        image: 'https://picsum.photos/150/150?random=11'
      },
      {
        id: 'f7',
        name: 'Dr. S. Nair',
        designation: 'Associate Professor',
        qualification: 'Ph.D. (IIT Madras)',
        specialization: 'Signal Processing',
        email: 'snair@kluniversity.in',
        image: 'https://picsum.photos/150/150?random=12'
      }
    ],
    contact: {
      email: 'hod.ece@kluniversity.in',
      phone: '+91 866 2577716',
      location: 'L-Block, 2nd Floor, Green Fields, Vaddeswaram'
    }
  }
];