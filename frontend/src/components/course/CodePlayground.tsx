

import { useEffect, useMemo, useState } from "react";
import { Play, RotateCcw, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type PlaygroundLanguage = "html-css" | "javascript" | "python";

interface CodePlaygroundProps {
  code: string;
  language: PlaygroundLanguage;
}

const escapeScriptValue = (value: string) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

function createPreview(code: string, language: PlaygroundLanguage) {
  const safeCode = escapeScriptValue(code);

  if (language === "python") {
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body { background:#0f172a; color:#e2e8f0; font:14px monospace; padding:16px; }
#status { color:#38bdf8; margin-bottom:12px; }
pre { white-space:pre-wrap; overflow-wrap:anywhere; }
</style>
</head>
<body>
<div id="status">Loading Python runtime...</div>
<pre id="output"></pre>
<script src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"><\/script>
<script>
const userCode = ${safeCode};
const output = document.getElementById("output");
const status = document.getElementById("status");

async function run() {
  try {
    const pyodide = await loadPyodide();
    pyodide.setStdout({ batched: text => output.textContent += text + "\\n" });
    pyodide.setStderr({ batched: text => output.textContent += text + "\\n" });
    status.textContent = "Python is ready";
    const result = await pyodide.runPythonAsync(userCode);
    if (result !== undefined && result !== null) {
      output.textContent += String(result);
    }
  } catch (error) {
    status.textContent = "Execution error";
    output.textContent += String(error);
  }
}
run();
<\/script>
</body>
</html>`;
  }

  if (language === "javascript") {
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body { background:#0f172a; color:#e2e8f0; font:14px monospace; padding:16px; }
h3 { color:#38bdf8; font: bold 14px sans-serif; }
pre { white-space:pre-wrap; overflow-wrap:anywhere; }
</style>
</head>
<body>
<h3>JavaScript output</h3>
<div id="app"></div>
<pre id="output"></pre>
<script>
const userCode = ${safeCode};
const output = document.getElementById("output");
const originalLog = console.log;
console.log = (...args) => {
  output.textContent += args.map(value =>
    typeof value === "object" ? JSON.stringify(value) : String(value)
  ).join(" ") + "\\n";
};
try {
  new Function(userCode)();
} catch (error) {
  output.textContent += String(error);
}
<\/script>
</body>
</html>`;
  }

  // HTML and CSS lessons
  if (/<(!doctype|html|head|body|main|section|div|h[1-6]|p|form|ul|ol|table)\b/i.test(code)) {
    return code;
  }

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body { font-family: Arial, sans-serif; padding: 24px; color: #1e293b; }
${code}
</style>
</head>
<body>
<h2>Live CSS Preview</h2>
<p>Edit the CSS in the editor and run it to see the changes.</p>
<div class="card">Sample content card</div>
<button>Sample button</button>
</body>
</html>`;
}

export default function CodePlayground({
  code,
  language,
}: CodePlaygroundProps) {
  const [editorCode, setEditorCode] = useState(code);
  const [runCode, setRunCode] = useState(code);

  useEffect(() => {
    setEditorCode(code);
    setRunCode(code);
  }, [code, language]);

  const preview = useMemo(
    () => createPreview(runCode, language),
    [runCode, language]
  );

  return (
    <section className="mt-8 overflow-hidden rounded-xl border border-cyan-500/20 bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 p-4">
        <div className="flex items-center gap-2 font-bold text-white">
          <Code2 className="h-5 w-5 text-cyan-400" />
          Try It Yourself
        </div>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-300">
          {language === "html-css"
            ? "HTML / CSS"
            : language === "javascript"
              ? "JavaScript"
              : "Python"}
        </span>
      </div>

      <div className="p-4">
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Edit your code
        </label>
        <textarea
          value={editorCode}
          onChange={(event) => setEditorCode(event.target.value)}
          spellCheck={false}
          aria-label="Code editor"
          className="min-h-[240px] w-full resize-y rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm leading-6 text-green-300 outline-none focus:border-cyan-500"
        />

        <div className="mt-3 flex flex-wrap gap-3">
          <Button
            onClick={() => setRunCode(editorCode)}
            className="gap-2"
          >
            <Play className="h-4 w-4" />
            Run Code
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setEditorCode(code);
              setRunCode(code);
            }}
            className="gap-2 border-slate-600 text-slate-200 hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Code
          </Button>
        </div>
      </div>

      <div className="border-t border-slate-700 p-4">
        <h3 className="mb-3 font-semibold text-white">Output Preview</h3>
        <iframe
          title="Code execution output"
          sandbox="allow-scripts"
          srcDoc={preview}
          className="h-[320px] w-full rounded-lg border border-slate-700 bg-white"
        />
        <p className="mt-2 text-xs text-slate-400">
          Code runs in an isolated preview. Do not enter passwords or private
          information into code examples.
        </p>
      </div>
    </section>
 );
}
