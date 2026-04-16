import { z } from 'zod';

export const step1Schema = z.object({
  firstName: z.string().min(1, 'El nombre es requerido'),
  lastName: z.string().min(1, 'El apellido es requerido'),
  profession: z.string().min(1, 'La profesión es requerida'),
  city: z.string().min(1, 'La ciudad es requerida'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(8, 'El teléfono es necesario'),
  linkedin: z.string().url('URL de LinkedIn inválida').optional().or(z.literal('')),
});

export const step2Schema = z.object({
  photoUrl: z.string().min(1, 'La foto es requerida. Por favor sube o toma una foto.'),
  processedPhotoUrl: z.string().optional(),
});

export const step3Schema = z.object({
  aboutMe: z.string().min(20, 'Por favor descríbete un poco más (al menos 20 caracteres)'),
  achievements: z.string().min(10, 'Agrega al menos un par de logros relevantes'),
});

const experienceSchema = z.object({
  company: z.string().min(1, 'Obligatorio'),
  role: z.string().min(1, 'Obligatorio'),
  startDate: z.string().min(1, 'Obligatorio'),
  endDate: z.string().optional(),
  currentJob: z.boolean(),
  description: z.string().min(10, 'Añade una descripción de tus responsabilidades'),
}).refine(data => {
  if (!data.currentJob && (!data.endDate || data.endDate.trim() === '')) {
    return false;
  }
  return true;
}, {
  message: "Si no es tu trabajo actual, debes ingresar la fecha de fin",
  path: ["endDate"],
});

export const step4Schema = z.object({
  experience: z.array(experienceSchema).min(1, 'Debes agregar al menos una experiencia laboral').max(5, 'Máximo 5 experiencias permitidas'),
});

const educationSchema = z.object({
  institution: z.string().min(1, 'Obligatorio'),
  degree: z.string().min(1, 'Obligatorio'),
  year: z.string().min(4, 'Ej. 2024'),
  gpa: z.string().optional(),
});

export const step5Schema = z.object({
  education: z.array(educationSchema).min(1, 'Debes agregar al menos un registro académico').max(3, 'Máximo 3 registros permitidos'),
});

const skillSchema = z.object({
  name: z.string().min(1, 'Obligatorio'),
  level: z.enum(['básico', 'intermedio', 'avanzado']),
});

const languageSchema = z.object({
  name: z.string().min(1, 'Obligatorio'),
  level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
});

export const step6Schema = z.object({
  skills: z.array(skillSchema).min(1, 'Agrega al menos una habilidad'),
  languages: z.array(languageSchema).min(1, 'Agrega al menos un idioma'),
});

export const step7Schema = z.object({
  style: z.enum(['Dark', 'Minimal', 'Creative', 'Tech', 'Corporate'], { required_error: 'Selecciona un estilo' }),
  targetCompany: z.string().min(3, 'Describe el tipo de empresa a la que apuntas'),
  threeWords: z.string().min(3, 'Agrega al menos 3 palabras (separadas por coma)'),
});

export const step8Schema = z.object({
  oldCvUrl: z.string().nullable().optional(),
  additionalPhotoUrl: z.string().nullable().optional(),
});

export const fullBriefSchema = z.object({
  ...step1Schema.shape,
  ...step2Schema.shape,
  ...step3Schema.shape,
  ...step4Schema.shape,
  ...step5Schema.shape,
  ...step6Schema.shape,
  ...step7Schema.shape,
  ...step8Schema.shape,
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;
export type Step4Data = z.infer<typeof step4Schema>;
export type Step5Data = z.infer<typeof step5Schema>;
export type Step6Data = z.infer<typeof step6Schema>;
export type Step7Data = z.infer<typeof step7Schema>;
export type Step8Data = z.infer<typeof step8Schema>;
export type FullBriefData = z.infer<typeof fullBriefSchema>;
