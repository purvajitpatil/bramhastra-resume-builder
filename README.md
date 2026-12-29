# ProResumeBuilder

**Build a resume with a live preview, ten templates and AI feedback, then download it as a PDF.**

**[Live app](https://bramhastra-resume-builder.vercel.app)**

`React 18` `TypeScript` `Vite` `Tailwind CSS` `shadcn/ui` `Gemini API`

## Screenshots

![Editor with the live preview on the right](screenshots/editor.png)

| Templates | Skills |
|---|---|
| ![Templates](screenshots/templates.png) | ![Skills](screenshots/skills.png) |

The person in the resume is made up.

## Features

- **Guided forms** for personal details, experience, education, skills, projects and certifications.
- **Ten templates** with instant preview: professional, modern, creative, technical, executive, minimalist, academic, startup, graphic and tech modern.
- **AI review:** an estimated ATS score by section with suggestions, and help with writing text.
- **PDF download** in A4, made in the browser.

## Run it

You need Node.js 18 or later.

```bash
git clone https://github.com/purvajitpatil/bramhastra-resume-builder.git
cd bramhastra-resume-builder
npm install
npm run dev
```

## Project structure

```
src/components/forms        input forms
src/components/templates    the ten templates
src/components              builder, preview, ATS analysis
src/lib                     Gemini calls and PDF export
```

## Limits

- The ATS score is a language model's estimate, not the result of a real applicant tracking system.
- The PDF is made from an image of the page, so its text cannot be selected, and an ATS may not be able to read it.
- Resume content is sent to Google Gemini when you ask for feedback.
- No automated tests yet.

The first version was generated with [Lovable](https://lovable.dev) and then extended.
