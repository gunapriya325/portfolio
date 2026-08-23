import { Component } from '@angular/core';

@Component({
  selector: 'app-certificates',
  standalone: true,
  templateUrl: './certificates.html',
  styleUrl: './certificates.css',
})
export class Certificates {
  certificates = [
    {
      year: '2026',
      title: 'Gen AI Tools',
      organization: 'NASSCOM IT-ITeS SSC',
      description:
        'Successfully completed the Gen AI Tools course under the FutureSkills Prime digital skilling initiative, gaining practical exposure to modern Generative AI tools and applications.',
      skills: ['Generative AI', 'AI Tools', 'FutureSkills Prime'],
      link: 'certificates/gen-ai-tools.jpg',
    },

    {
      year: '2026',
      title: 'Gen AI NASSCOM',
      organization: 'SFJ',
      description:
        'Successfully cleared the Gen AI NASSCOM assessment and gained foundational knowledge of Generative AI concepts and applications aligned with industry competency standards.',
      skills: ['Generative AI', 'AI', 'NASSCOM'],
      link: 'certificates/gen-ai-nasscom.png',
    },

    {
      year: '2026',
      title: 'Agentic AI Bootcamp',
      organization: 'MaanavaN AI Upskills',
      description:
        'Successfully completed the Agentic AI Bootcamp, gaining practical knowledge of building and working with AI agents through hands-on training.',
      skills: ['Agentic AI', 'AI Agents', 'Generative AI'],
      link: 'certificates/agentic-ai-bootcamp.jpeg',
    },
    {
      year: '2026',
      title: 'Angular Development Internship',
      organization: 'Startup Company',
      description:
        'Successfully completed a one-month Angular Development Internship, gaining hands-on experience in building responsive web applications, developing REST APIs, integrating MongoDB, and working on a real-world Smart Mess Management System using a complete full-stack development workflow.',
      skills: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      link: 'certificates/angularintern.pdf',
    },
    {
      year: '2025 - 2026',
      title: 'Cloud Computing Internship',
      organization: 'Top Tech Developers',
      description:
        'Completed a 10-day Cloud Computing Internship and developed a Student Registration System using HTML, CSS, JavaScript, SQL, and NetBeans while gaining practical exposure to cloud technologies, database integration, and web application development.',
      skills: ['HTML', 'CSS', 'JavaScript', 'SQL', 'NetBeans'],
      link: 'certificates/cloud-internship.pdf',
    },
    {
      year: '2025',
      title: 'MongoDB Learning & Certification',
      organization: 'MongoDB',
      description:
        'Completed 10 MongoDB courses covering MongoDB fundamentals, Atlas administration, security, backup and recovery, replication, monitoring, metrics, administration, and observability.',
      skills: ['MongoDB', 'MongoDB Atlas', 'Database Administration', 'Monitoring', '10 Courses'],
      link: 'certificates/mongodb-certificates.pdf',
    },
    {
      year: '2024',
      title: 'Core Java Workshop',
      organization: 'AVC College of Engineering',
      description:
        'Participated in a Core Java Workshop to strengthen programming fundamentals, object-oriented programming concepts, problem-solving skills, and technical interview preparation.',
      skills: ['Core Java', 'OOP', 'Problem Solving'],
      link: 'certificates/java-workshop.pdf',
    },
  ];
}
