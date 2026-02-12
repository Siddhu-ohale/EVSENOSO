export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    date: string;
    excerpt: string;
    author: string;
    category: string;
    image: string;
}

export const blogs: BlogPost[] = [
    {
        id: "1",
        title: "The Future of Embedded Systems in Industrial IoT",
        slug: "future-embedded-systems-industrial-iot",
        date: "Jan 15, 2026",
        excerpt: "Exploring how advanced microcontrollers and 5G are revolutionizing factory floors.",
        author: "Dr. Arshad Khan",
        category: "Tech Trends",
        image: "/images/blog/iot.jpg"
    },
    {
        id: "2",
        title: "Optimizing Sensor Precision for Chemical Manufacturing",
        slug: "optimizing-sensor-precision",
        date: "Dec 20, 2025",
        excerpt: "Technical deep-dive into calibration techniques for high-reliability environments.",
        author: "Engr. Sarah Chen",
        category: "Engineering",
        image: "/images/blog/calibration.jpg"
    },
    {
        id: "3",
        title: "Evsenso Launches New Ultra-Efficient Data Logger",
        slug: "evsenso-launches-new-data-logger",
        date: "Nov 05, 2025",
        excerpt: "We are proud to announce the release of the DL-X2, setting a new benchmark for low-power operation.",
        author: "Company News",
        category: "News",
        image: "/images/blog/launch.jpg"
    }
];
