// UI strings for the custom components. German is the default language of the site; English lives under /en/.
export type Lang = 'de' | 'en';

export function langOf(locals: App.Locals): Lang {
	return locals.starlightRoute?.lang === 'en' ? 'en' : 'de';
}

/** Prefix for internal links in the given language. */
export const base = (lang: Lang) => (lang === 'en' ? '/en' : '');

const de = {
	pill: 'Open Source',
	soon: { banner: 'OpenSteuer erscheint in Kürze. Download und Quellcode folgen mit dem ersten Release.', pill: 'Erscheint in Kürze' },
	h1a: 'Deine Steuererklärung,',
	h1b: 'von Anfang bis Ende.',
	lead: 'Von deinen Belegen bis zu den exakten Eingaben für ELSTER. Dein KI-Assistent liest deine Unterlagen, OpenSteuer prüft die amtlichen Richtlinien, zitiert das Gesetz und rechnet jeden Euro exakt. Abschicken tust du selbst, deine Daten bleiben auf deinem Rechner.',
	start: 'Loslegen',
	demoButton: 'Demo ansehen',
	demo: {
		kicker: 'So sieht es aus',
		title: 'Ein Satz, und die Anlage N füllt sich',
		lead: 'Claude Code mit OpenSteuer rechts, Mein ELSTER links. Der Assistent liest die Belege, OpenSteuer rechnet und erstellt die exakten Eingaben, dann trägt er sie Feld für Feld ins Formular ein. Abgeschickt wird nichts.',
		note: 'Echte Aufnahme, beschleunigt. Fiktive Beispieldaten (Max Mustermann).',
		aria: 'Video: Claude Code trägt mit OpenSteuer eine Anlage N in Mein ELSTER ein',
	},
	worksWith: 'Funktioniert mit',
	anyHost: 'jeder MCP-Host',
	run: {
		title: 'opensteuer · Erklärung 2025',
		local: 'lokal',
		read: 'Liest deine Lohnsteuerbescheinigung 2025',
		readRows: [['Name'], ['Steuer-ID'], ['Bruttoarbeitslohn'], ['Lohnsteuer']],
		handbook: 'Prüft die Richtlinien der Finanzverwaltung',
		law: 'Zitiert das Gesetz',
		lawNote: '§ 9 Abs. 1 Satz 3 Nr. 4 EStG · 0,30 € je km, ab km 21: 0,38 €',
		calc: 'Rechnet jeden Euro',
		calcRows: ['Fahrten 180 Tage × 18 km', 'Homeoffice 40 Tage', 'Laptop', 'Werbungskosten (statt 1.230 € Pauschbetrag)'],
		plan: 'Erstellt die exakten ELSTER-Eingaben',
		planNote: 'Anlage N · geprüft gegen die amtlichen ELSTER-Feldregeln',
		ready: 'Bereit für Mein ELSTER',
		refund: 'Erstattung +91,00 €',
		send: ['Einmal gegenlesen, dann schickst ', 'du', ' sie ab.'],
		aria: 'Beispiel: ein Durchlauf mit OpenSteuer',
	},
	flow: [
		['Du', 'beantwortest ein paar Fragen und teilst deine Belege'],
		['Dein KI-Assistent', 'fragt, erklärt und hält jede Angabe mit Quelle fest'],
		['OpenSteuer', 'rechnet jede Zahl exakt, zitiert das Gesetz, speichert den Fall auf deinem Rechner'],
		['ELSTER', 'OpenSteuer trägt alles in dein Mein-ELSTER-Formular ein, du prüfst und schickst selbst ab'],
	],
	flowAria: 'So entsteht eine Erklärung',
	graph: {
		sources: ['14 Steuergesetze', 'BMF-Handbücher', 'ELSTER-Feldregeln'],
		sourcesLabel: 'amtliche Quellen',
		case: 'Dein Fall, lokal',
		caseNote: 'jede Angabe mit Quelle',
		edges: ['Belege', 'Tool-Aufrufe', 'exakte Eingaben'],
		send: 'du schickst ab',
	},
	features: {
		exact: ['Auf den Cent wie ELSTER', 'Eine deterministische Engine für 2025 und 2026 übernimmt jede Rechnung. Bei einer echten, komplexen Erklärung (Gehalt und freiberufliche Einkünfte, zwei Arbeitswege, ein Umzug, ein Studium, Unterhalt an Eltern im Ausland) stimmte sie Zeile für Zeile mit ELSTER überein, bis auf den Cent der Erstattung.'],
		exactStat: 'Abweichung zu ELSTER',
		checks: [
			'Lohnsteuer aufgerundet angerechnet, wie beim Finanzamt',
			'Soli auf die Abgeltungsteuer, auch unter der Freigrenze',
			'Unterhalt für mehrere Personen je Person berechnet',
			'Ländergruppen aus der amtlichen BMF-Tabelle',
		],
		law: ['Jede Zahl mit Gesetz', 'Jede Zeile trägt ihre Rechtsgrundlage. 14 Steuergesetze und die BMF-Handbücher sind eine Frage entfernt.'],
		lawStat: 'Steuergesetze',
		elster: ['Exakte ELSTER-Eingaben', 'Kennzahl, Zeile und Wert für Mein ELSTER, geprüft gegen die amtlichen Feldregeln.'],
		elsterStat: 'bekannte Felder (2025)',
		local: ['Nichts verlässt deinen Rechner', 'Kein Konto, kein API-Schlüssel, keine Netzwerkaufrufe. Dein Fall liegt in einem Ordner, der dir gehört.'],
		localStat: 'Netzwerkaufrufe',
		guess: ['Schätzungen rutschen nicht durch', 'Solange Schätzungen oder Platzhalter offen sind, gilt dein Fall als nicht bereit. Vor dem Absenden liest du jeden wichtigen Betrag einmal gegen.'],
		deadline: ['Fristen, exakt', 'Abgabe- und Einspruchsfristen nach der Abgabenordnung, mit Wochenenden und Feiertagen.'],
	},
	never: [
		['Es schickt nie ohne dich ab', 'Kein Tool meldet sich für dich bei ELSTER an. Gesendet wird nur, wenn du selbst auf Senden drückst; deine PIN sieht der Assistent nie.'],
		['Es rät nie für dich', 'Schätzungen bleiben offen, bis du sie bestätigst. Belegte Angaben brauchen eine Quelle.'],
		['Es meldet nichts nach Hause', 'Keine Telemetrie, kein Konto. Dein Fall ist ein Ordner auf deinem Rechner.'],
		['Es ist keine Steuerberatung', 'Ein transparentes Werkzeug. Bei komplexen Fällen hilft ein Steuerberater oder Lohnsteuerhilfeverein.'],
	],
	clients: {
		desktop: 'Erweiterung mit einem Klick',
		terminal: 'Terminal',
		editor: 'Editor',
		config: 'Standard-Konfiguration',
		anyHost: 'Jeder MCP-Host',
		ids: { desktop: 'claude-desktop', any: 'jeder-mcp-host' },
	},
	footer: {
		tagline: 'Deine Steuererklärung, von Anfang bis Ende vorbereitet. Abschicken tust du selbst. Kostenlos, quelloffen, lokal.',
		cols: [
			['Doku', [['Installieren', '/start/install/'], ['Assistent verbinden', '/start/connect/'], ['Deine erste Erklärung', '/start/first-return/'], ['Tools', '/reference/tools/']]],
			['Vertrauen', [['So funktioniert es', '/concepts/how-it-works/'], ['Amtliche Quellen', '/concepts/sources/'], ['Datenschutz und Sicherheit', '/concepts/privacy/'], ['FAQ', '/faq/']]],
			['Projekt', [['Quellcode', 'repo'], ['Releases', 'repo/releases'], ['Problem melden', 'repo/issues'], ['Diese Doku bearbeiten', 'site']]],
		],
		legal: 'Keine Steuerberatung. OpenSteuer ist ein unabhängiges Projekt und nicht mit der Finanzverwaltung verbunden. ELSTER ist eine Marke ihres Inhabers. Claude, GitHub Copilot, Visual Studio Code und Cursor sind Marken ihrer Inhaber und werden hier nur zur Angabe der Kompatibilität genannt.',
	},
	theme: 'Zwischen hellem und dunklem Design wechseln',
	langLabel: 'Sprache',
};

const en: typeof de = {
	pill: 'Open source',
	soon: { banner: 'OpenSteuer is coming soon. Downloads and source code follow with the first release.', pill: 'Coming soon' },
	h1a: 'Your German tax return,',
	h1b: 'end to end.',
	lead: 'From your documents to the exact ELSTER entries. Your AI assistant reads your documents; OpenSteuer checks the official guidelines, cites the law and computes every euro. You file it yourself, and your data stays on your machine.',
	start: 'Get started',
	demoButton: 'Watch the demo',
	demo: {
		kicker: 'See it in action',
		title: 'One sentence, and the Anlage N fills itself',
		lead: 'Claude Code with OpenSteuer on the right, Mein ELSTER on the left. The assistant reads the documents, OpenSteuer computes the exact entries, then it types them into the form field by field. Nothing is sent.',
		note: 'Real recording, sped up. Fictional sample data (Max Mustermann).',
		aria: 'Video: Claude Code with OpenSteuer fills an Anlage N in Mein ELSTER',
	},
	worksWith: 'Works with',
	anyHost: 'any MCP host',
	run: {
		title: 'opensteuer · 2025 return',
		local: 'local',
		read: 'Reads your Lohnsteuerbescheinigung 2025',
		readRows: [['Name'], ['Steuer-ID'], ['Gross wage'], ['Lohnsteuer']],
		handbook: 'Checks the Finanzamt guidelines',
		law: 'Cites the law',
		lawNote: '§ 9 Abs. 1 Satz 3 Nr. 4 EStG · 0.30 € per km, 0.38 € from km 21',
		calc: 'Computes every euro',
		calcRows: ['Commute 180 days × 18 km', 'Home office 40 days', 'Laptop', 'Work expenses (not 1,230 € flat)'],
		plan: 'Prepares the exact ELSTER entries',
		planNote: 'Anlage N · checked against the official ELSTER field rules',
		ready: 'Ready for Mein ELSTER',
		refund: 'refund +91.00 €',
		send: ['Read back once, then ', 'you', ' press send.'],
		aria: 'An example OpenSteuer run',
	},
	flow: [
		['You', 'answer a few questions, share your documents'],
		['Your AI assistant', 'asks, explains, records each fact with its source'],
		['OpenSteuer', 'computes every number exactly, cites the law, keeps the case on your computer'],
		['ELSTER', 'OpenSteuer enters everything into your Mein ELSTER form, you check and press send'],
	],
	flowAria: 'How a return flows',
	graph: {
		sources: ['14 tax laws', 'BMF handbooks', 'ELSTER field rules'],
		sourcesLabel: 'official sources',
		case: 'Your case, local',
		caseNote: 'every fact with its source',
		edges: ['documents', 'tool calls', 'exact entries'],
		send: 'you press send',
	},
	features: {
		exact: ['Matches ELSTER to the cent', 'A deterministic engine for 2025 and 2026 does every calculation. On a real, complex return (salary and freelance income, two commutes, a move, a degree, support for parents abroad) it matched ELSTER line by line, down to the refund in cents.'],
		exactStat: 'difference to ELSTER',
		checks: [
			'Lohnsteuer credited rounded up, as the Finanzamt does',
			'Soli on the flat tax, even below the exemption limit',
			'Support for several people computed per person',
			'Country groups read from the official BMF table',
		],
		law: ['Every number cites the law', 'Each line carries its legal reference. 14 tax laws and the BMF handbooks are one question away.'],
		lawStat: 'tax laws',
		elster: ['Exact ELSTER entries', 'Field number, row and value for Mein ELSTER, checked against the official field rules.'],
		elsterStat: 'fields known (2025)',
		local: ['Nothing leaves your computer', 'No account, no API key, no network calls. Your case lives in a folder you own.'],
		localStat: 'network calls',
		guess: ['Guesses cannot slip through', 'While estimates or placeholders are open, your case is marked not ready. Before you file, you read back every key amount once.'],
		deadline: ['Deadlines, exactly', 'Filing and objection deadlines per the Abgabenordnung, with weekends and public holidays.'],
	},
	never: [
		['It never sends without you', 'No tool logs in to ELSTER for you. A return is sent only when you press send yourself; the assistant never sees your PIN.'],
		['It never guesses for you', 'Estimates stay open until you confirm them. Verified facts need a source.'],
		['It never phones home', 'No telemetry, no account. Your case is a folder on your computer.'],
		['It is not a tax advisor', 'A transparent tool. For complex situations, ask a Steuerberater or a Lohnsteuerhilfeverein.'],
	],
	clients: {
		desktop: 'one-click extension',
		terminal: 'terminal',
		editor: 'editor',
		config: 'standard config',
		anyHost: 'Any MCP host',
		ids: { desktop: 'claude-desktop', any: 'any-mcp-host' },
	},
	footer: {
		tagline: 'Your German tax return, prepared end to end. You file it yourself. Free, open source, local.',
		cols: [
			['Docs', [['Install', '/start/install/'], ['Connect your assistant', '/start/connect/'], ['Your first return', '/start/first-return/'], ['Tools', '/reference/tools/']]],
			['Trust', [['How it works', '/concepts/how-it-works/'], ['Official sources', '/concepts/sources/'], ['Privacy and safety', '/concepts/privacy/'], ['FAQ', '/faq/']]],
			['Project', [['Source code', 'repo'], ['Releases', 'repo/releases'], ['Report an issue', 'repo/issues'], ['Edit these docs', 'site']]],
		],
		legal: 'Not tax advice (keine Steuerberatung). OpenSteuer is an independent project, not affiliated with the German tax administration. ELSTER is a trademark of its owner. Claude, GitHub Copilot, Visual Studio Code and Cursor are trademarks of their owners and appear here only to show compatibility.',
	},
	theme: 'Switch between dark and light theme',
	langLabel: 'Language',
};

export const strings = { de, en };
export const t = (lang: Lang) => strings[lang];

// Until the first release the code repository is private: no links to it, a notice instead.
export const LAUNCHED = false;
export const REPO = 'https://github.com/opensteuer/opensteuer-mcp';
export const SITE_REPO = 'https://github.com/opensteuer/opensteuer.github.io';
