import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ucvla",
    title: "UCVLA: User-Conditioned Vision-Language-Action Models",
    shortTitle: "UCVLA",
    tagline:
      "Personalizing robot foundation models with per-user bias vectors.",
    bullets: [
      "Trained per-user bias vectors $b_u$ with a frozen RDT-2 backbone and measured divergence between user embeddings using cosine similarity.",
    ],
    technologies: ["VLA", "RDT-2", "PyTorch"],
    status: "completed",
    startDate: "2025-11",
    endDate: "2026-06",
    advisor: "Prof. Jonathan Kao",
    lab: "UCLA Neural Engineering and Computation Lab",
  },
  {
    id: "easyreach",
    title: "EasyReach: Adaptive Robotic Arm Assistance for Wheelchair Users",
    shortTitle: "EasyReach",
    tagline: "Accessible object retrieval with a motion-tracked robot arm.",
    bullets: [
      "Deployed Vicon motion capture with under 5 mm tracking precision for object retrieval with a physical UR5e robot arm.",
      "Ran 500+ reachability scenarios in Unity to test arm kinematics, reducing physical testing time by about 80%.",
    ],
    technologies: ["Vicon", "Unity", "ROS 2", "MoveIt", "UR5e"],
    status: "completed",
    startDate: "2024-09",
    endDate: "2026-06",
    advisor: "Prof. Yang Zhang",
    lab: "UCLA HiLab",
  },
  {
    id: "viscoder",
    title: "VisCoder Bench: Do Coders Need Eyes?",
    shortTitle: "VisCoder Bench",
    tagline:
      "Benchmarking visual grounding for multimodal coding agents on 50 executable CV tasks.",
    bullets: [
      "Built a Docker-based benchmark of 50 executable computer vision tasks on A100 GPUs to evaluate multimodal coding agents.",
      "Analyzed 900+ trajectories and found that visual grounding increased success on geometric tasks by a factor of 4.3.",
    ],
    technologies: [
      "VLM",
      "Docker",
      "A100",
      "OpenCV",
      "PyTorch",
      "Multimodal Agents",
    ],
    status: "completed",
    startDate: "2025-09",
    endDate: "2025-11",
    advisor: "Prof. Achuta Kadambi",
    lab: "UCLA Visual Machines Group",
  },
  {
    id: "usb-hid-programmer",
    title: "Open Source High-Throughput USB HID Programmer for 8051 & AVR",
    shortTitle: "USB HID Programmer",
    tagline:
      "Driverless cross-platform flashing toolchain for embedded development.",
    bullets: [
      "Built a driverless cross-platform C++ USB programmer with a C# GUI for AVR microcontrollers, cutting flash programming time by 80%.",
    ],
    technologies: ["C++", "C#", "USB HID", "8051", "AVR", "Embedded"],
    status: "completed",
    startDate: "2022-09",
    endDate: "2023-06",
    institution: "National Tsing Hua University",
  },
];
