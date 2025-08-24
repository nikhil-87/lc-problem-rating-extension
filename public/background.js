const DATA_URL = "https://zerotrac.github.io/leetcode_problem_rating/data.json";

async function fetchData() {
  const res = await fetch(DATA_URL);
  const data = await res.json();

  await chrome.storage.local.set({
    ratingsData: data,
    lastFetched: Date.now()
  });

  return data;
}

chrome.runtime.onInstalled.addListener(() => {
  fetchData();
});

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.type === "GET_RATINGS") {
    chrome.storage.local.get(["ratingsData", "lastFetched"], async (result) => {
      const oneDay = 24 * 60 * 60 * 1000;
      if (!result.ratingsData || Date.now() - result.lastFetched > oneDay) {
        const fresh = await fetchData();
        sendResponse({ data: fresh });
      } else {
        sendResponse({ data: result.ratingsData });
      }
    });
    return true;
  }
});
