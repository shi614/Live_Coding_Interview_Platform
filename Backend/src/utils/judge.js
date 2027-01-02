const { randomUUID } = require("crypto");
const { isDeepStrictEqual } = require("util");
const runCode = require("./runCode");

const judge = async (code, functionName, tests) => {
  const marker = `RESULT-${randomUUID()}`;
  const inputs = tests.map((t) => t.input);

  const script = `${code}
;{
  const answers = ${JSON.stringify(inputs)}.map((args) => {
    try {
      return { value: ${functionName}(...args) };
    } catch (err) {
      return { error: String(err) };
    }
  });
  console.log("\\n${marker}" + JSON.stringify(answers));
}`;

  const { output, error } = await runCode(script);
  const at = output.lastIndexOf(marker);
  if (error || at === -1) {
    return { logs: output, error: error || "Code did not finish", results: [] };
  }

  const answers = JSON.parse(output.slice(at + marker.length));
  const results = tests.map((t, i) => ({
    input: t.input,
    expected: t.expected,
    actual: answers[i].value,
    error: answers[i].error,
    passed: !answers[i].error && isDeepStrictEqual(answers[i].value, t.expected),
  }));
  return { logs: output.slice(0, at).trim(), error: "", results };
};

module.exports = judge;