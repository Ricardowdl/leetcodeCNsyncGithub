//this script should only run in leetcode/problems/*.cn pages  (i.e. the problem page)

import { LeetCodeHandler, GithubHandler } from '../handlers';

const leetcode = new LeetCodeHandler();
const github = new GithubHandler();

const sleep = async (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
chrome.runtime.onMessage.addListener(async function (request, _s, _sendResponse) {
  if (request && request.type === 'debug-alert') {
    alert(request.data.message);
  }

  if (request && request.type === 'get-submission') {
    const questionSlug = request?.data?.questionSlug;
    console.log('Received get-submission request for:', questionSlug);

    if (!questionSlug) {
        console.error('No questionSlug received');
        return;
    }

    let retries = 0;
    console.log('Fetching submission details...');
    let submission = await leetcode.getSubmission(questionSlug);
    while (!submission && retries < 3) {
      retries++;
      console.log(`Retry ${retries}/3: Fetching submission...`);
      await sleep(retries * 1000);
      submission = await leetcode.getSubmission(questionSlug);
    }
    
    if (!submission) {
        console.error('Failed to find submission after retries');
        // alert('LeetSync: Failed to find submission details.');
        return;
    }

    console.log('Submission found:', submission);

    //validate submission's timestamp, if its was submitted more than 1 minute ago, then its an old submission and we should ignore it
    const now = new Date();
    const submissionDate = new Date(submission.timestamp * 1000);
    const diff = now.getTime() - submissionDate.getTime();
    const diffInMinutes = Math.floor(diff / 1000 / 60);
    
    console.log(`Submission time diff: ${diffInMinutes} minutes`);

    if (diffInMinutes > 1) {
        console.warn('Submission is too old (> 1 min), ignoring.');
        // alert('LeetSync: Submission ignored (too old).');
        return;
    }

    console.log('Pushing to GitHub...');
    try {
        const isPushed = await github.submit(submission);
        if (isPushed) {
            console.log('Successfully pushed to GitHub');
            alert('LeetSync: Successfully pushed to GitHub!');
            chrome.runtime.sendMessage({ type: 'set-fire-icon' });
        } else {
            console.error('Failed to push to GitHub (github.submit returned false)');
            alert('LeetSync: Failed to push to GitHub.');
        }
    } catch (error) {
        console.error('Error during GitHub push:', error);
        alert(`LeetSync: Error pushing to GitHub: ${error}`);
    }
  }
});
