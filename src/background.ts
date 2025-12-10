chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.type === 'set-fire-icon') {
    //set icon to fire then back to normal after 2 second

    chrome.action.setIcon(
      {
        path: '../../icon-fire-96x96.gif',
      },
      () => {
        setTimeout(() => {
          chrome.action.setIcon({
            path: '../../logo96.png',
          });
        }, 5000);
      },
    );
  }
  /* Will be used if we want to get messages from content scripts to background script */
  sendResponse({ status: 'OK' });
});
chrome.cookies.get({ name: 'LEETCODE_SESSION', url: 'https://leetcode.cn/' }, function (cookie) {
  if (!cookie) return;
  chrome.storage.sync.set({ leetcode_session: cookie.value }, () => {
    console.log(`Leetcode Synced Successfully`);
  });
});

chrome.cookies.onChanged.addListener(function (info) {
  const { cookie } = info;
  //get LEETCODE_SESSION cookie
  if (cookie.name === 'LEETCODE_SESSION') {
    //save cookie value to local storage
    chrome.storage.sync.set({ leetcode_session: cookie?.value || null }, () => {
      console.log(`Leetcode Re-Synced Successfully`);
    });
  }
});
chrome.storage.sync.onChanged.addListener((changes) => {
  console.log(`🚀 ~ file: background.ts:68 ~ changes:`, JSON.stringify(changes, null, 2));
});

export const sendMessageToContentScript = (type: string, data: any) => {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    if (!tabs.length || !tabs[0].id) return;
    chrome.tabs.sendMessage(tabs[0].id, { type, data }, function (response) {
      if (chrome.runtime.lastError) {
        console.log(chrome.runtime.lastError.message);
        // Handle the error here
        return;
      }
      console.log(`✅ Acknowledged`, response);
    });
  });
};

// Listen for submit request
chrome.webRequest.onCompleted.addListener(
  (details: chrome.webRequest.WebResponseCacheDetails) => {
    // Debug log to see all captured requests
    // console.log('Captured request:', details.method, details.url);

    // Check if it's a POST request to submit the code
    if (
      details.method === 'POST' &&
      details.url.startsWith('https://leetcode.cn/problems/') &&
      details.url.includes('/submit/')
    ) {
      const questionSlug = details.url.match(/\/problems\/(.*)\/submit/)?.[1] ?? null;
      console.log('Submission detected for:', questionSlug);

      if (!questionSlug) {
        console.error('Failed to extract questionSlug from URL:', details.url);
        return;
      }
      
      // Send immediate alert to content script to verify interception
      // sendMessageToContentScript('debug-alert', { 
      //   message: `Background intercepted submission for: ${questionSlug}` 
      // });

      // Wait 5 secs to complete the checks
      // Send a message to the content script to get the submission
      setTimeout(() => {
        console.log('Sending get-submission message to content script...');
        sendMessageToContentScript('get-submission', { questionSlug });
      }, 5000);
    }
  },
  {
    urls: ['https://leetcode.cn/problems/*/submit/'],
    types: ['xmlhttprequest'],
  },
);
export {};
