import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    threejs,
} from '../assets'

export const navLinks = [
    {
        id: 'about',
        title: 'About',
    },
    {
        id: 'work',
        title: 'Work',
    },
    {
        id: 'contact',
        title: 'Contact',
    },
]

const services = [
    {
        title: 'Data Analyst',
        icon: web,
    },
    {
        title: 'BI & Dashboard Developer',
        icon: mobile,
    },
    {
        title: 'Data Cleaning Specialist',
        icon: backend,
    },
    {
        title: 'Content Creator',
        icon: creator,
    },
]

const technologies = [
    {
        name: 'SQL',
        icon: html,
    },
    {
        name: 'Python',
        icon: css,
    },
    {
        name: 'Power BI',
        icon: javascript,
    },
    {
        name: 'Excel',
        icon: typescript,
    },
    {
        name: 'Web Scraping',
        icon: reactjs,
    },
    {
        name: 'R',
        icon: redux,
    },
    {
        name: 'Java',
        icon: tailwind,
    },
    {
        name: 'DAX',
        icon: nodejs,
    },
    {
        name: 'Jupyter Notebook',
        icon: mongodb,
    },
    {
        name: 'git',
        icon: git,
    },
]

export type ExperienceType = {
    title: string
    company_name: string
    icon: string
    iconBg: string
    date: string
    points: string[]
}

const experiences: ExperienceType[] = [
    {
        title: 'React.js Developer',
        company_name: 'Starbucks',
        icon: starbucks,
        iconBg: '#383E56',
        date: 'March 2020 - April 2021',
        points: [
            'Developing and maintaining web applications using React.js and other related technologies.',
            'Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.',
            'Implementing responsive design and ensuring cross-browser compatibility.',
            'Participating in code reviews and providing constructive feedback to other developers.',
        ],
    },
    {
        title: 'React Native Developer',
        company_name: 'Tesla',
        icon: tesla,
        iconBg: '#E6DEDD',
        date: 'Jan 2021 - Feb 2022',
        points: [
            'Developing and maintaining web applications using React.js and other related technologies.',
            'Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.',
            'Implementing responsive design and ensuring cross-browser compatibility.',
            'Participating in code reviews and providing constructive feedback to other developers.',
        ],
    },
    {
        title: 'Web Developer',
        company_name: 'Shopify',
        icon: shopify,
        iconBg: '#383E56',
        date: 'Jan 2022 - Jan 2023',
        points: [
            'Developing and maintaining web applications using React.js and other related technologies.',
            'Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.',
            'Implementing responsive design and ensuring cross-browser compatibility.',
            'Participating in code reviews and providing constructive feedback to other developers.',
        ],
    },
    {
        title: 'Full stack Developer',
        company_name: 'Meta',
        icon: meta,
        iconBg: '#E6DEDD',
        date: 'Jan 2023 - Present',
        points: [
            'Developing and maintaining web applications using React.js and other related technologies.',
            'Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.',
            'Implementing responsive design and ensuring cross-browser compatibility.',
            'Participating in code reviews and providing constructive feedback to other developers.',
        ],
    },
]

const testimonials = [
    {
        testimonial:
            'I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.',
        name: 'Sara Lee',
        designation: 'CFO',
        company: 'Acme Co',
        image: 'https://randomuser.me/api/portraits/women/4.jpg',
    },
    {
        testimonial:
            "I've never met a web developer who truly cares about their clients' success like Rick does.",
        name: 'Chris Brown',
        designation: 'COO',
        company: 'DEF Corp',
        image: 'https://randomuser.me/api/portraits/men/5.jpg',
    },
    {
        testimonial:
            "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
        name: 'Lisa Wang',
        designation: 'CTO',
        company: '456 Enterprises',
        image: 'https://randomuser.me/api/portraits/women/6.jpg',
    },
]

const projects = [
    {
        name: 'Sales Insights',
        description:
            'Interactive dashboard that analyze sales data to identify trends, track performance , and support decision - making with clear visual reports.',
        tags: [
            {
                name: 'PowerBI',
                color: 'blue-text-gradient',
            },
            {
                name: 'SQL',
                color: 'green-text-gradient',
            },
            {
                name: 'DAX',
                color: 'pink-text-gradient',
            },
        ],
        image: carrent,
        source_code_link: 'https://github.com/TharunKumarReddyA-fr/Sales_Insights',
    },
    {
        name: 'Web Scraping',
        description:
            'Data extraction project built using Octoparse to collect,clean, and organize information from multiple websites for efficient analysis.',
        tags: [
            {
                name: 'Octoparse',
                color: 'blue-text-gradient',
            },
            {
                name: 'DataExtraction',
                color: 'green-text-gradient',
            },
            {
                name: 'Automation',
                color: 'pink-text-gradient',
            },
        ],
        image: jobit,
        source_code_link: 'https://github.com/TharunKumarReddyA-fr/Web-Scraping/tree/main/Web_Scraping',
    },
    {
        name: 'LLM Data Analysis Tool',
        description:
            'AI-powered platform that allows users to upload datasets, generate meaningful questions, and receive instant insights through natural language queries.',
        tags: [
            {
                name: 'OpenAI',
                color: 'blue-text-gradient',
            },
            {
                name: 'streamlit',
                color: 'green-text-gradient',
            },
            {
                name: 'python',
                color: 'pink-text-gradient',
            },
        ],
        image: tripguide,
        source_code_link: 'https://github.com/TharunKumarReddyA-fr/LLM_Data_analysis_tool',
    },
]

export { services, technologies, experiences, testimonials, projects }
