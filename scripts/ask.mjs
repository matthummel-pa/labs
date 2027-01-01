// Ask the web one question through the Perplexity Agent API. Local use only: every call is billed
// to your key, so the build, the workflows and the public page never run this.
// Usage: npm run ask -- "Your question" [--effort medium]
import { parseArgs } from 'node:util';
import Perplexity from '@perplexity-ai/perplexity_ai';

const EFFORTS = ['fast', 'low', 'medium', 'high', 'xhigh', 'ultra'];
const fail = (message) => { console.error(message); process.exit(1); };

let args;
try {
  args = parseArgs({ allowPositionals: true, options: { effort: { type: 'string', default: 'low' } } });
} catch (e) { fail(e.message); }
const question = args.positionals.join(' ').trim();
const { effort } = args.values;

if (!question) fail('Usage: npm run ask -- "Your question" [--effort medium]');
if (!EFFORTS.includes(effort)) fail(`--effort must be one of: ${EFFORTS.join(', ')}`);
if (!process.env.PERPLEXITY_API_KEY) fail('PERPLEXITY_API_KEY not set. Create a key at https://console.perplexity.ai and add it to .env.');

try {
  // The effort level picks the model and turns on web_search.
  const response = await new Perplexity().responses.create({
    input: question,
    effort,
    instructions: 'Search the web before you answer. Lead with the answer, keep it short, and say so when the sources do not settle the question.',
  });
  const text = (response.output_text || '').trim();
  if (!['completed', 'incomplete'].includes(response.status) || !text) throw new Error(response.error?.message || `status ${response.status}`);

  console.log(text);
  if (response.status === 'incomplete') console.log('\n(The answer hit its length limit and was cut off.)');

  const results = response.output.filter((item) => item.type === 'search_results').flatMap((item) => item.results);
  // Keyed on id and URL, so every [web:N] marker in the text has a matching source.
  const sources = [...new Map(results.map((r) => [`${r.id} ${r.url}`, r])).values()];
  console.log(sources.length ? '\nSources:' : '\nNo web sources came back. Check this answer.');
  for (const s of sources) console.log(`[${s.id}] ${s.title || s.url}\n    ${s.url}`);

  const cost = response.usage?.cost?.total_cost;
  console.error(`\n${response.model}${cost == null ? '' : `, $${cost.toFixed(4)}`}`);
} catch (e) {
  if (e.status === 401) fail('Perplexity rejected the API key.');
  if (e.status === 429) fail('Perplexity is rate limiting this key. Try again shortly.');
  fail(`Perplexity request failed: ${e.message}`);
}
