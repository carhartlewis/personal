type Project = {
  name: string
  description: string
  link: string
  id: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Comp AI',
    description:
      'An open source platform that helps startups get compliant with frameworks like SOC 2, ISO 27001, HIPAA and GDPR.',
    link: 'https://trycomp.ai/?utm_source=lewiscarhart.com',
    id: 'project1',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Comp AI',
    title: 'Founder & CEO',
    start: 'Jan 2025',
    end: 'Present',
    link: 'https://trycomp.ai',
    id: 'work1',
  },
  {
    company: 'LinkDR',
    title: 'Founder & CEO',
    start: 'April 2024',
    end: 'November 2024',
    link: 'https://linkdr.com',
    id: 'work2',
  },
  {
    company: 'Leap AI',
    title: 'Founding Growth Engineer',
    start: '2023',
    end: '2024',
    link: 'https://tryleap.ai',
    id: 'work3',
  },
]

export const BLOG_POSTS: BlogPost[] = []

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'X',
    link: 'https://x.com/@lewisbuildsai',
  },
  {
    label: 'GitHub',
    link: 'https://github.com/carhartlewis',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/lewiscarhart',
  },
]

export const EMAIL = 'hello@lewiscarhart.com'
