# Resume

[Tyler_Lindow_Resume.pdf](./Tyler_Lindow_Resume.pdf) is built from [resume.html](./resume.html).

The header picture is drawn by [picture.js](./picture.js).

Edit the HTML, then rebuild it with Node and Playwright:

```bash
node resume/build.js
```

The committed copy leaves out the phone number. To add it to a private copy:

```bash
RESUME_PHONE="(555) 555-5555" node resume/build.js /tmp/resume.pdf
```
