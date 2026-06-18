// src/components/templates/types.ts
// Interface partagée par tous les templates "Static" (version server-side pour PDF)
import { CvData } from "../../types/cv";

export interface TemplateStaticProps {
  cvData: CvData;
}
