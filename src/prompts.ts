// Ready-made prompts users copy into their AI assistant. German is the default language, English under /en/.
import type { Lang } from './i18n';

const SITE = 'https://opensteuer.github.io';
const RELEASES = 'https://github.com/opensteuer/opensteuer-mcp/releases/latest';

export const prompts = {
	install: {
		de: `Bitte richte OpenSteuer (https://github.com/opensteuer/opensteuer-mcp) als MCP-Server für mich ein.

1. Erkenne mein Betriebssystem und meine Prozessorarchitektur und lade die passende Datei aus ${RELEASES} (opensteuer-<os>-<arch>, unter Windows mit .exe).
2. Speichere sie dauerhaft, z. B. als ~/bin/opensteuer oder C:\\Tools\\opensteuer.exe. Unter macOS und Linux: chmod +x, unter macOS zusätzlich xattr -d com.apple.quarantine.
3. Prüfe mit "<pfad> version", dass sie läuft.
4. Registriere sie in diesem Assistenten als MCP-Server "opensteuer": Befehl = vollständiger Pfad, Argument = mcp. Anleitung je Assistent: ${SITE}/start/connect/
5. Sag mir, ob ich neu starten muss. Teste danach mit dem Tool calculate: Jahr 2025, 50.000 € brutto, 8.000 € Lohnsteuer.`,
		en: `Please set up OpenSteuer (https://github.com/opensteuer/opensteuer-mcp) as an MCP server for me.

1. Detect my operating system and CPU architecture and download the matching file from ${RELEASES} (opensteuer-<os>-<arch>, with .exe on Windows).
2. Store it permanently, e.g. as ~/bin/opensteuer or C:\\Tools\\opensteuer.exe. On macOS and Linux: chmod +x, on macOS also xattr -d com.apple.quarantine.
3. Check that it runs with "<path> version".
4. Register it in this assistant as an MCP server named "opensteuer": command = the full path, argument = mcp. Per-assistant guide: ${SITE}/en/start/connect/
5. Tell me if I need to restart. Then test it with the calculate tool: year 2025, 50,000 € gross, 8,000 € Lohnsteuer.`,
	},
	return: {
		de: `Hilf mir bei meiner Einkommensteuererklärung 2025 mit den OpenSteuer-Tools.

- Öffne meinen Fall mit case_open und frag mich nur, was next_questions liefert, eine Frage nach der anderen.
- Rechne nie selbst und wende keine Pauschalen oder Höchstbeträge selbst an. Jede Zahl kommt aus calculate oder case_status.
- Speichere jede Angabe mit case_update, mit ehrlichem Status und Quelle (Beleg oder meine Aussage).
- Erkläre deutsche Begriffe kurz und nenne zu jedem Abzug die Rechtsgrundlage.
- Zum Schluss: lies mir alle wichtigen Werte einmal vor und erstelle dann mit elster_fill_plan die Eingaben für Mein ELSTER. Abschicken mache ich selbst.`,
		en: `Help me prepare my 2025 German income tax return with the OpenSteuer tools.

- Open my case with case_open and only ask what next_questions returns, one question at a time.
- Never compute anything yourself or apply lump sums or caps yourself. Every number comes from calculate or case_status.
- Record every fact with case_update, with an honest status and source (a document or my statement).
- Explain German terms briefly and name the legal reference for every deduction.
- At the end: read all key values back to me once, then create the Mein ELSTER entries with elster_fill_plan. I press send myself.`,
	},
} satisfies Record<string, Record<Lang, string>>;

export const copyStrings = {
	de: { title: 'Lass das deinen Assistenten machen', text: 'Kopieren, in Claude, Codex, Copilot, Gemini oder deinen Assistenten einfügen, fertig.', copy: 'Prompt kopieren', done: 'Kopiert', show: 'Prompt ansehen' },
	en: { title: 'Let your assistant do it', text: 'Copy, paste into Claude, Codex, Copilot, Gemini or your assistant, done.', copy: 'Copy prompt', done: 'Copied', show: 'Show prompt' },
} satisfies Record<Lang, Record<string, string>>;
