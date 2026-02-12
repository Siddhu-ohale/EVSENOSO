export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
}

export const services: Service[] = [
    {
        id: "1",
        title: "Instrumentation Design",
        description: "Custom sensor integration and measurement systems tailored for your industrial processes.",
        icon: "Activity"
    },
    {
        id: "2",
        title: "Embedded Systems Development",
        description: "End-to-end firmware development and hardware design for IoT and industrial control.",
        icon: "Cpu"
    },
    {
        id: "3",
        title: "Industrial Automation",
        description: "Complete PLC and SCADA solutions to optimize factory floors and reduce downtime.",
        icon: "Settings"
    },
    {
        id: "4",
        title: "Manufacturing Consulting",
        description: "Expert guidance on scaling production and implementing smart factory technologies.",
        icon: "Factory"
    }
];
