import { monthlyCapsule } from "./monthly-capsule";
import p1 from "@/assets/autoridad/p1.jpg";
import p2 from "@/assets/autoridad/p2.jpg";
import p3 from "@/assets/autoridad/p3.jpg";
import p4 from "@/assets/autoridad/p4.jpg";
import p5 from "@/assets/autoridad/p5.jpg";
import p6 from "@/assets/autoridad/p6.jpg";
import p7 from "@/assets/autoridad/p7.jpg";
import p8 from "@/assets/autoridad/p8.jpg";
import p9 from "@/assets/autoridad/p9.jpg";
import p10 from "@/assets/autoridad/p10.jpg";

export type CapsuleEdition = {
  id: string;
  month: string;
  category: string;
  title: string;
  pieces: ReadonlyArray<{ id: string; name: string; description: string; free: boolean }>;
  images: readonly string[];
};

// Only supplied editions belong in the archive; do not generate historical capsules.
export const capsuleArchive: readonly CapsuleEdition[] = [{
  id: "octubre",
  month: "Octubre",
  category: "Autoridad",
  title: "Autoridad: el estilo que manda sin decir una palabra",
  pieces: monthlyCapsule,
  images: [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10],
}];

export const currentCapsule = capsuleArchive[0];