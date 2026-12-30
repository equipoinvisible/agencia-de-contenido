export const args = process.argv.slice(2);
const i = args.indexOf("--lang");
export const idioma = /^es/i.test((i < 0 ? "" : args.splice(i, 2)[1]) || process.env.AGENCIA_IDIOMA || Intl.DateTimeFormat().resolvedOptions().locale) ? "es" : "en";
export const t = (es, en) => idioma === "es" ? es : en;
