import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

function extractTextFromAdf(adf) {
  if (!adf) return '';
  if (typeof adf === 'string') return adf;
  let text = '';
  if (Array.isArray(adf.content)) {
    for (const node of adf.content) {
      if (node.type === 'text' && node.text) text += node.text;
      else if (node.type === 'hardBreak') text += '\n';
      else {
        const childText = extractTextFromAdf(node);
        if (childText) text += childText + (node.type === 'paragraph' ? ' ' : '');
      }
    }
  }
  return text.trim();
}

async function buildStory(issueKey) {
  const issueRes = await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,status,priority,description`);
  if (!issueRes.ok) return { error: `Failed to fetch ${issueKey}` };
  const issueData = await issueRes.json();

  const commentsRes = await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}/comment?maxResults=50`);
  let comments = [];
  if (commentsRes.ok) {
    const cData = await commentsRes.json();
    comments = (cData.comments || []).map((c) => extractTextFromAdf(c.body)).filter(Boolean);
  }

  const summary = issueData.fields?.summary || issueKey;
  const status = issueData.fields?.status?.name || 'Open';
  const priority = issueData.fields?.priority?.name || 'Medium';
  const desc = extractTextFromAdf(issueData.fields?.description);
  const latestUpdate = comments.length > 0 ? comments.join(' → ') : (desc || 'Investigation started.');

  return {
    issueKey,
    summary,
    status,
    priority,
    commentsCount: comments.length,
    latestUpdate,
    stakeholderDraft: `Update on "${summary}": Our engineering team has identified the root cause and is actively deploying a fix. Current status: ${status}. Next update in 15 minutes.`,
    postMortem: `Ensure automated pre-deployment checks and database/API safeguards are verified before shipping changes related to "${summary}".`
  };
}

resolver.define('getIncidentStory', async ({ context }) => {
  const issueKey = context?.extension?.issue?.key;
  if (!issueKey) return { error: 'No Jira issue key found in context.' };
  return await buildStory(issueKey);
});

export const handler = resolver.getDefinitions();

export async function fetchJiraContext(payload) {
  const issueKey = payload?.issueKey || payload?.context?.issueKey;
  if (!issueKey) return { error: 'Provide a Jira issue key.' };
  return await buildStory(issueKey);
}
