export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  shortDescription: string;
  image: string;
  specs: { [key: string]: string };
}

export const products: Product[] = [
  {
    id: "1",
    name: "Industrial Pressure Sensor P100",
    slug: "industrial-pressure-sensor-p100",
    category: "Sensors",
    shortDescription: "High-precision pressure monitoring for harsh industrial environments.",
    description: "The P100 series offers reliable pressure measurement in liquid and gaseous media. With its robust stainless steel design and advanced EM shielding, it is perfect for factory automation.",
    image: "/images/products/pressure-sensor.jpg",
    specs: {
      "Range": "0-100 Bar",
      "Accuracy": "±0.5% FS",
      "Output": "4-20mA",
      "IP Rating": "IP67"
    }
  },
  {
    id: "2",
    name: "Smart Data Logger DL-X1",
    slug: "smart-data-logger-dl-x1",
    category: "Data Loggers",
    shortDescription: "Multi-channel data acquisition with cloud sync capabilities.",
    description: "Our flagship data logger supports up to 16 analog inputs and features built-in 4G connectivity for real-time remote monitoring.",
    image: "/images/products/data-logger.jpg",
    specs: {
      "Channels": "16 Analog",
      "Storage": "32GB SD",
      "Wireless": "4G / Wi-Fi",
      "Battery": "72 Hours Backup"
    }
  },
  {
    id: "3",
    name: "Embedded Controller Board v4",
    slug: "embedded-controller-v4",
    category: "Embedded Systems",
    shortDescription: "Customizable STM32-based controller for automation.",
    description: "Designed for industrial throughput, this controller board features reinforced IO protection and multiple communication ports (CAN, RS485).",
    image: "/images/products/embedded.jpg",
    specs: {
      "MCU": "STM32H7",
      "Interfaces": "CAN, RS485, Ethernet",
      "Operating Temp": "-40°C to 85°C",
      "Power": "24V DC"
    }
  }
];
