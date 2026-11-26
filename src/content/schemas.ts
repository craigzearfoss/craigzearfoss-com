import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "availability": z.string(),
        "tagline": z.string(),
        "description": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string()
      }),
      "skills": z.object({
        "label": z.string(),
        "title": z.string(),
        "categories": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "items": z.array(z.string())
        }))
      }),
      "projects": z.object({
        "label": z.string(),
        "title": z.string(),
        "viewAll": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string(),
          "tags": z.array(z.string())
        }))
      }),
      "cta": z.object({
        "label": z.string(),
        "title": z.string(),
        "description": z.string(),
        "button": z.string()
      })
    }),
    resume: z.object({
      "header": z.object({
        "name": z.string(),
        "title": z.string(),
        "location": z.string(),
        "email": z.string(),
        "github": z.string(),
        "linkedin": z.string(),
        "resumeUrl": z.string()
      }),
      "summary": z.object({
        "label": z.string(),
        "title": z.string(),
        "body": z.string()
      }),
      "experience": z.object({
        "label": z.string(),
        "title": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "company": z.string(),
          "role": z.string(),
          "period": z.string(),
          "location": z.string(),
          "bullets": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        }))
      }),
      "education": z.object({
        "label": z.string(),
        "title": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "institution": z.string(),
          "degree": z.string(),
          "period": z.string(),
          "location": z.string()
        }))
      }),
      "certifications": z.object({
        "label": z.string(),
        "title": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "issuer": z.string(),
          "year": z.string()
        }))
      }),
      "skills": z.object({
        "label": z.string(),
        "title": z.string(),
        "categories": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "items": z.array(z.string())
        }))
      })
    }),
    contact: z.object({
      "label": z.string(),
      "title": z.string(),
      "intro": z.string(),
      "email": z.string(),
      "github": z.string(),
      "linkedin": z.string(),
      "form": z.object({
        "namePlaceholder": z.string(),
        "emailPlaceholder": z.string(),
        "subjectPlaceholder": z.string(),
        "messagePlaceholder": z.string(),
        "submitLabel": z.string(),
        "sendingLabel": z.string(),
        "successMessage": z.string()
      })
    }),
    projects: z.object({
      "label": z.string(),
      "title": z.string(),
      "placeholder": z.string()
    }),
    learning: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "description": z.string()
      })
    }),
    about: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "bio": z.object({
        "intro": z.string(),
        "background": z.string(),
        "approach": z.string()
      }),
      "personal": z.object({
        "label": z.string(),
        "title": z.string(),
        "description": z.string(),
        "interests": z.array(z.object({
          "id": z.string(),
          "icon": z.string(),
          "label": z.string(),
          "detail": z.string()
        }))
      }),
      "facts": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "cta": z.object({
        "resumeLabel": z.string(),
        "contactLabel": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;