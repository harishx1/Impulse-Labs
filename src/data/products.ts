import { Activity, Brain, Ear, Eye, Mic } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  categoryBrand: string;
  targetPersona: string;
  description: string;
  features: string[];
  imagePath: string;
  icon: React.ElementType;
}

export const productsList: Product[] = [
  {
    id: "mindcore",
    name: "MindCore",
    subtitle: "MindDrive",
    categoryBrand: "ImpulseLabs",
    targetPersona: "For: Paralyzed / Locked-In",
    description: "Flagship BCI with 4,096 electrodes. Complete thought and voice control.",
    features: [
      "4,096 high-density electrodes",
      "Thought/Voice dual-mode control",
      "Controls computers and mobility devices"
    ],
    imagePath: "/assets/images/mindcore.png",
    icon: Brain,
  },
  {
    id: "hearsync",
    name: "HearSync X1",
    subtitle: "AudioRealm",
    categoryBrand: "ImpulseLabs",
    targetPersona: "Target: Deaf / Severe Hearing Loss",
    description: "Restores hearing via cochlear neural interface overriding nerve damage.",
    features: [
      "512-channel interface",
      "Real-time environment equalization",
      "Direct neural sound transmission"
    ],
    imagePath: "/assets/images/hearsync.png",
    icon: Ear,
  },
  {
    id: "opticsync",
    name: "OpticSync Pro",
    subtitle: "OptiVision",
    categoryBrand: "ImpulseLabs",
    targetPersona: "Target: Blind / Visually Impaired",
    description: "Cortical visual implant delivering detailed sight using nano-LED arrays.",
    features: [
      "4K neural resolution",
      "Thermal and night vision modes",
      "AI object recognition synthesis"
    ],
    imagePath: "/assets/images/opticsync.png",
    icon: Eye,
  },
  {
    id: "speakflow",
    name: "SpeakFlow",
    subtitle: "VocalLink",
    categoryBrand: "ImpulseLabs",
    targetPersona: "Target: Mute / Non-speaking",
    description: "Translates intended speech directly from the motor cortex to audible voice.",
    features: [
      "Subvocal motor recognition",
      "Real-time voice synthesis",
      "150+ accents and languages"
    ],
    imagePath: "/assets/images/speakflow.png",
    icon: Mic,
  },
  {
    id: "vitacore",
    name: "VitaCore",
    subtitle: "VitaWatch",
    categoryBrand: "ImpulseLabs",
    targetPersona: "Target: Critically ill patients",
    description: "Clinical-grade continuous monitoring directly linked to central nervous system data.",
    features: [
      "Cardiac, O2, glucose, temp monitoring",
      "Predictive sepsis detection",
      "Arrhythmia detection (95% accuracy)"
    ],
    imagePath: "/assets/images/vitacore.png",
    icon: Activity,
  }
];
