
const fs = require('node:fs');
const path = require('node:path');

const publicPath = path.join(process.cwd(), 'public');

const files = fs.readdirSync(publicPath);

const resume = files.find(filename =>
    /^adel_resume_.*\.pdf$/i.test(filename.trim())
);

if (!resume) {
    throw new Error('No resume PDF found in public/');
}

const output = `export const resumeFilename = ${JSON.stringify('/' + resume)};`;

fs.writeFileSync(
    path.join(process.cwd(), 'src/app/(viewer)/resume/resume-filename.ts'),
    output
);

console.log(`Found resume: ${resume}`);
