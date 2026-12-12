import data from "../../tools/cv/cv.json";

const split = (s: string) => s.split(/\s+[–-]\s+/);

export const cv = data;

export const jobs = data.experience.map(j => {
  const [title, sub] = split(j.title);
  const [from, to] = split(j.dates);
  return { ...j, role: title, sub, from, to };
});

export const degree = data.education.degree.replace(/^\s*\S+\s*/, "");

export const languages = data.languages.map(l => {
  const m = l.match(/^(.*) \((.*)\)$/);
  return { name: m?.[1] ?? l, level: m?.[2] ?? "" };
});

export const companies = jobs.reduce<{ company: string; roles: typeof jobs }[]>(
  (acc, j) => {
    const last = acc.at(-1);
    if (last?.company === j.company) last.roles.push(j);
    else acc.push({ company: j.company, roles: [j] });
    return acc;
  },
  []
);
