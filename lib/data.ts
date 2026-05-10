export type Project = {
  id: number;
  category: string;
  status: "IN PROGRESS" | "SHIPPED";
  statusColor: string;
  type: string;
  title: string;
  desc: string;
  tags: string[];
  featured: boolean;
};

export type Job = {
  period: string;
  role: string;
  company: string;
  location: string;
  desc: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

/* ── Projects ── */
export const projects: Project[] = [
  {
    id: 1,
    category: "CV",
    status: "IN PROGRESS",
    statusColor: "#f59e0b",
    type: "MSc Thesis",
    title: "Traffic Sign Recognition",
    desc: "Three-stage pipeline: YOLOv8 detects signs in street images, ResNet50/EfficientNetB4 classifies them across 43 categories, and MarianMT outputs confidence-aware descriptions in English, French, and Arabic. Trained on GTSRB, cross-domain tested on Mapillary Vistas. Built with PyTorch, Ultralytics, and HuggingFace.",
    tags: ["PyTorch", "YOLOv8", "HuggingFace", "OpenCV"],
    featured: true,
  },
  {
    id: 2,
    category: "IOT",
    status: "SHIPPED",
    statusColor: "#4ade80",
    type: "Personal Project",
    title: "Smart Door Lock",
    desc: "Full ESP32 build with WiFi, Blynk server, and a personal app for four-digit PIN authentication. Handles EEPROM credential storage, NTP timestamped access logs, and auto-reconnect logic. Still running at my family's home in Pakistan over a year later.",
    tags: ["ESP32", "MicroPython", "Blynk", "Bluetooth", "EEPROM"],
    featured: true,
  },
  {
    id: 3,
    category: "ROBOTICS",
    status: "SHIPPED",
    statusColor: "#4ade80",
    type: "BS Project",
    title: "Line Following Robot",
    desc: "Built from scratch, not a kit. Sourced the motors, wired servos and ultrasonic sensors, wrote the control logic from the ground up. Autonomous line tracking on a Raspberry Pi Pico using an IR sensor array. Fully powered by MicroPython with PWM-based motor speed control.",
    tags: ["Raspberry Pi Pico", "MicroPython", "Motor Driver", "Embedded"],
    featured: true,
  },
  {
    id: 4,
    category: "CV",
    status: "SHIPPED",
    statusColor: "#4ade80",
    type: "BS Final Year Project",
    title: "AI Traffic Violation Detection",
    desc: "Real-time pipeline that detects traffic violations from a camera feed using OpenCV and reads number plates with OCR. Auto-generates digital challans per detected event. Built as my BS final year project.",
    tags: ["OpenCV", "OCR", "Python"],
    featured: false,
  },
  {
    id: 5,
    category: "NLP",
    status: "SHIPPED",
    statusColor: "#4ade80",
    type: "MSc Project",
    title: "Fake News Detection using NLP",
    desc: "Benchmarked four models on the WELFake dataset: Logistic Regression, SVM, BiLSTM with GloVe, and DistilBERT. DistilBERT came out on top at F1 0.9860. Delivered as an MSc coursework report.",
    tags: ["DistilBERT", "scikit-learn", "HuggingFace", "PyTorch"],
    featured: false,
  },
  {
    id: 6,
    category: "DATA",
    status: "SHIPPED",
    statusColor: "#4ade80",
    type: "MSc Project",
    title: "Big Data Road Traffic Analysis",
    desc: "PySpark pipeline on UK road accident data. Apriori for association rules, KMeans for clustering, SARIMA for temporal forecasting, and Louvain for community detection in the accident network. Delivered as MSc coursework.",
    tags: ["PySpark", "SARIMA", "KMeans", "Apriori", "Python"],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/* ── Skills (embedded-first order) ── */
export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "MicroPython", "C (Micro C)", "SQL"],
  },
  {
    label: "Embedded / IoT",
    items: ["ESP32", "Raspberry Pi Pico", "Arduino", "Blynk", "Servo & Motor Control", "Ultrasonic Sensors"],
  },
  {
    label: "Hardware",
    items: ["Board-level Diagnostics", "Microsoldering", "Multimeter", "Component-level Repair", "Schematic Reading"],
  },
  {
    label: "Vision",
    items: ["OpenCV", "MediaPipe", "YOLO", "PyTorch"],
  },
  {
    label: "ML / AI",
    items: ["TensorFlow", "scikit-learn", "HuggingFace", "PySpark"],
  },
  {
    label: "Data",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  {
    label: "Tools",
    items: ["Git", "Jupyter", "Google Colab", "VS Code"],
  },
];

/* ── Experience ── */
export const experience: Job[] = [
  {
    period: "2026 feb – present",
    role: "Mobile Technician",
    company: "Dropfix Limited",
    location: "Walthamstow, London, UK",
    desc: "This is where the real board-level work started. Diagnosed and repaired phones, tablets, laptops, TVs, smartwatches anything a customer brought in that runs on power. Worked under a microscope most days. Replaced charging ICs, reflowed BGA chips, traced shorts on power rails, swapped backlight drivers. If it wasn't turning on or wasn't charging, I figured out why.",
  },
  {
    period: "2025 sep – 2026 feb",
    role: "Mobile Technician",
    company: "Phone Junction",
    location: "Epping, London, UK",
    desc: "Started here with the basics. Screen replacements, battery swaps, charging port swaps across iPhones and Androids. Learned to use a hot air station and soldering iron properly. Mostly component-swap work, not board-level, but it's where I got comfortable opening devices without breaking them.",
  },
  {
    period: "2025 jan – jul",
    role: "Python Developer",
    company: "Hur Tech",
    location: "Bahawalpur, Pakistan",
    desc: "Wrote Python day to day across client projects. Mostly automation scripts, data processing pipelines, and internal tools. Fixed bugs more than I wrote features. Spent a lot of time reading other people's code and figuring out why it broke. Sat in on client calls, scoped small tasks, pushed to production with supervision.",
  },
  {
    period: "2024 sep – dec",
    role: "Python Developer Intern",
    company: "Hur Tech",
    location: "Bahawalpur, Pakistan",
    desc: "First real job writing code. Built small utility scripts, helped test existing tools, and got thrown into a codebase I didn't understand for the first two weeks. Learned Git properly here, not from a tutorial. Picked up how a development team actually works: standups, code reviews, deadlines that move.",
  },
];
