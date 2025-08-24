// LeetCode Rating Extension - Content Script

function createLoadingBadges() {
  // Remove any existing badges first
  const existingRating = document.getElementById("leetcode-rating-badge");
  const existingContest = document.getElementById("leetcode-contest-badge");
  if (existingRating) existingRating.remove();
  if (existingContest) existingContest.remove();

  // Find container using the same logic as the main function
  const possibleSelectors = [
    // Target the specific badges container with difficulty and topics
    'div.flex.gap-1:has([class*="difficulty"]), div.flex.gap-1:has([class*="Topics"]), div.flex.gap-1:has([class*="Companies"])',
    // More specific badges container selectors
    'div.flex.gap-1.flex-wrap:has(.rounded-full)',
    'div[class*="flex"][class*="gap"]:has(.rounded-full)',
    // Fallback to flex containers near difficulty or topics
    '.flex.gap-1', 
    '.flex.gap-2',
    '[class*="flex"][class*="gap"]',
    // Problem title area selectors
    'h1[class*="text"], [class*="title"] h1',
    'div:has(h1)'
  ];

  let container = null;
  let usedSelector = '';

  for (const selector of possibleSelectors) {
    try {
      const elements = document.querySelectorAll(selector);
      
      if (elements.length > 0) {
        if (selector.includes('badges container') || selector.includes('gap')) {
          // For badge containers, look for ones that likely contain difficulty/topic badges
          for (const element of elements) {
            const hasRelevantBadges = element.querySelector('[class*="difficulty"], [class*="Medium"], [class*="Hard"], [class*="Easy"]') ||
                                    element.textContent.includes('Topics') ||
                                    element.textContent.includes('Companies') ||
                                    element.textContent.includes('Hint') ||
                                    element.querySelector('.rounded-full');
            
            if (hasRelevantBadges) {
              container = element;
              usedSelector = `${selector} (badges container)`;
              break;
            }
          }
        }
        
        if (!container) {
          container = elements[0];
          usedSelector = selector;
        }
        break;
      }
    } catch (error) {
      // Continue to next selector if this one fails
    }
  }

  if (!container) {
    return;
  }

  // Create loading rating badge
  const loadingRatingBadge = document.createElement("div");
  loadingRatingBadge.id = "leetcode-rating-badge";
  loadingRatingBadge.textContent = "Rating - Loading";
  loadingRatingBadge.className = "relative inline-flex items-center justify-center text-caption px-2 py-1 gap-1 rounded-full bg-fill-secondary text-difficulty-medium dark:text-difficulty-medium";
  loadingRatingBadge.style.cssText = `
    position: relative !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    font-weight: 500 !important;
    padding: 4px 8px !important;
    gap: 4px !important;
    border-radius: 9999px !important;
    background-color: var(--fill-secondary, rgb(241 245 249)) !important;
    color: var(--difficulty-medium, rgb(251 146 60)) !important;
    white-space: nowrap !important;
    opacity: 0.7 !important;
  `;

  // Create loading contest badge
  const loadingContestBadge = document.createElement("div");
  loadingContestBadge.id = "leetcode-contest-badge";
  loadingContestBadge.textContent = "Contest ID - Loading";
  loadingContestBadge.className = "relative inline-flex items-center justify-center text-caption px-2 py-1 gap-1 rounded-full bg-fill-secondary text-sd-secondary-foreground";
  loadingContestBadge.style.cssText = `
    position: relative !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    font-weight: 500 !important;
    padding: 4px 8px !important;
    gap: 4px !important;
    border-radius: 9999px !important;
    background-color: var(--fill-secondary, rgb(241 245 249)) !important;
    color: var(--sd-secondary-foreground, rgb(100 116 139)) !important;
    white-space: nowrap !important;
    opacity: 0.7 !important;
  `;

  // Insert loading badges
  try {
    if (usedSelector.includes("badges container") && container.classList.contains('flex')) {
      container.appendChild(loadingRatingBadge);
      container.appendChild(loadingContestBadge);
    } else {
      const badgeContainer = document.createElement('div');
      badgeContainer.style.cssText = `
        display: flex !important;
        gap: 8px !important;
        margin: 8px 0 !important;
      `;
      badgeContainer.appendChild(loadingRatingBadge);
      badgeContainer.appendChild(loadingContestBadge);
      container.appendChild(badgeContainer);
    }
  } catch (error) {
    // Silently fail if insertion doesn't work
  }
}

async function insertProblemRating() {
  try {
    // Get problem slug from URL
    const pathParts = window.location.pathname.split("/");
    const slug = pathParts[2];

    if (!slug) {
      return;
    }

    // Create loading badges immediately
    createLoadingBadges();

    // Fetch rating data
    const response = await fetch("https://zerotrac.github.io/leetcode_problem_rating/data.json");
    const data = await response.json();

    // Find problem in dataset
    const problem = data.find(item => item.TitleSlug === slug);

    let ratingText = "";
    let contestText = "";
    if (problem) {
      ratingText = `Rating: ${Math.round(problem.Rating)}`;
      contestText = problem.ContestID_en || problem.ContestSlug || "Unknown Contest";
    } else {
      ratingText = "Rating: N/A";
      contestText = "Not in contest";
    }

    // Look for the specific badges container that contains Medium, Topics, Companies, Hint
    const possibleSelectors = [
      // Target the specific flex container with badges
      "div.flex.gap-1",
      ".flex.gap-1",
      // Look for containers that have Medium difficulty badge
      "div:has(.text-difficulty-medium)",
      "div:has([class*='difficulty'])",
      // Look for the parent container of difficulty badges
      ".text-difficulty-medium",
      ".text-difficulty-easy", 
      ".text-difficulty-hard",
      // Broader selectors as fallback
      "[data-cy='question-title']",
      "h1",
      ".text-title-large", 
      ".text-lg",
      ".font-medium",
      ".css-1jqueqk",
      // Look for common LeetCode layout patterns
      "div[class*='flex'][class*='items-center']",
      "div[class*='mb-4']",
      "div[class*='text-']",
      // Try broader selectors
      "[class*='title']",
      "[class*='question']",
      "[data-track-load='description_content']",
      ".flex.items-center.gap-1",
      ".flex.flex-wrap.items-center.gap-1"
    ];

    let container = null;
    let usedSelector = "";

    // Look for the badges container (div.flex.gap-1) that contains difficulty and other badges
    const badgeContainers = document.querySelectorAll('div.flex.gap-1');

    for (const badgeContainer of badgeContainers) {
      // Check if this container has difficulty badges or topics/companies badges
      const hasDifficulty = badgeContainer.querySelector('[class*="difficulty"]');
      const hasTopics = badgeContainer.textContent.includes('Topics');
      const hasCompanies = badgeContainer.textContent.includes('Companies');
      const hasHint = badgeContainer.textContent.includes('Hint');

      // If this container has difficulty badge or multiple expected badges, it's our target
      if (hasDifficulty || (hasTopics && hasCompanies) || hasHint) {
        container = badgeContainer;
        usedSelector = "div.flex.gap-1 (badges container)";
        break;
      }
    }

    // Fallback to other selectors if badges container not found
    if (!container) {
      for (const selector of possibleSelectors.slice(4)) { // Skip the div.flex.gap-1 selectors we already tried
        const elements = document.querySelectorAll(selector);
        
        if (elements.length > 0) {
          // For h1, try to find the one that looks like a problem title
          if (selector === "h1") {
            for (const h1 of elements) {
              const text = h1.textContent.trim();
              // Look for the problem title (contains the problem name)
              if (text.length > 5 && text.match(/^\d+\./)) {
                container = h1.parentElement;
                usedSelector = `${selector} parent`;
                break;
              }
            }
          } else {
            // For other selectors, check if they contain relevant content
            for (const element of elements) {
              const text = element.textContent.trim();
              if (text.match(/Medium|Easy|Hard/)) {
                container = element;
                usedSelector = selector;
                break;
              }
            }
            if (container) break;
          }
          
          if (container) break;
        }
      }
    }

    // Final fallback: use first h1 parent if available
    if (!container) {
      const h1 = document.querySelector('h1');
      if (h1) {
        container = h1.parentElement;
        usedSelector = "fallback h1 parent";
      }
    }

    if (container) {
      // Avoid duplicate insertion
      const existingRating = document.getElementById("leetcode-rating-badge");
      const existingContest = document.getElementById("leetcode-contest-badge");
      
      if (existingRating && existingContest) {
        existingRating.textContent = ratingText;
        existingContest.textContent = contestText;
        // Remove loading opacity
        existingRating.style.opacity = "1";
        existingContest.style.opacity = "1";
      } else {
        // Remove existing badges if they exist individually
        if (existingRating) existingRating.remove();
        if (existingContest) existingContest.remove();

        // Create rating badge with exact LeetCode styling
        const ratingBadge = document.createElement("div");
        ratingBadge.id = "leetcode-rating-badge";
        ratingBadge.textContent = ratingText;
        ratingBadge.className = "relative inline-flex items-center justify-center text-caption px-2 py-1 gap-1 rounded-full bg-fill-secondary text-difficulty-medium dark:text-difficulty-medium";
        ratingBadge.style.cssText = `
          position: relative !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          font-size: 12px !important;
          font-weight: 500 !important;
          padding: 4px 8px !important;
          gap: 4px !important;
          border-radius: 9999px !important;
          background-color: var(--fill-secondary, rgb(241 245 249)) !important;
          color: var(--difficulty-medium, rgb(251 146 60)) !important;
          white-space: nowrap !important;
        `;

        // Create contest badge with LeetCode's secondary button styling
        const contestBadge = document.createElement("div");
        contestBadge.id = "leetcode-contest-badge";
        contestBadge.textContent = contestText;
        contestBadge.className = "relative inline-flex items-center justify-center text-caption px-2 py-1 gap-1 rounded-full bg-fill-secondary text-sd-secondary-foreground";
        contestBadge.style.cssText = `
          position: relative !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          font-size: 12px !important;
          font-weight: 500 !important;
          padding: 4px 8px !important;
          gap: 4px !important;
          border-radius: 9999px !important;
          background-color: var(--fill-secondary, rgb(241 245 249)) !important;
          color: var(--sd-secondary-foreground, rgb(100 116 139)) !important;
          white-space: nowrap !important;
        `;

        // Try different insertion strategies based on the container type
        try {
          if (usedSelector.includes("badges container") && container.classList.contains('flex')) {
            // Perfect! This is the badges container, just append our badges
            container.appendChild(ratingBadge);
            container.appendChild(contestBadge);
          } else if (container.tagName === 'H1' || container.querySelector('h1')) {
            // If container is or contains h1, insert after it
            const h1 = container.tagName === 'H1' ? container : container.querySelector('h1');
            const badgeContainer = document.createElement('div');
            badgeContainer.style.cssText = `
              display: flex !important;
              gap: 8px !important;
              margin: 8px 0 !important;
            `;
            badgeContainer.appendChild(ratingBadge);
            badgeContainer.appendChild(contestBadge);
            
            if (h1.nextSibling) {
              h1.parentNode.insertBefore(badgeContainer, h1.nextSibling);
            } else {
              h1.parentNode.appendChild(badgeContainer);
            }
          } else {
            // Create a flex container and prepend it
            const badgeContainer = document.createElement('div');
            badgeContainer.style.cssText = `
              display: flex !important;
              gap: 8px !important;
              margin: 8px 0 !important;
            `;
            badgeContainer.appendChild(ratingBadge);
            badgeContainer.appendChild(contestBadge);
            container.insertBefore(badgeContainer, container.firstChild);
          }
        } catch (error) {
          try {
            const badgeContainer = document.createElement('div');
            badgeContainer.style.cssText = `
              display: flex !important;
              gap: 8px !important;
              margin: 8px 0 !important;
            `;
            badgeContainer.appendChild(ratingBadge);
            badgeContainer.appendChild(contestBadge);
            container.appendChild(badgeContainer);
          } catch (error2) {
            // Silently fail if insertion doesn't work
          }
        }
      }
    }
  } catch (error) {
    // Update loading badges to show error
    const existingRating = document.getElementById("leetcode-rating-badge");
    const existingContest = document.getElementById("leetcode-contest-badge");
    
    if (existingRating) {
      existingRating.textContent = "Rating - Error";
      existingRating.style.opacity = "1";
      existingRating.style.color = "var(--text-danger, #ef4444)";
    }
    
    if (existingContest) {
      existingContest.textContent = "Contest - Error";
      existingContest.style.opacity = "1";
      existingContest.style.color = "var(--text-danger, #ef4444)";
    }
  }
}

// Initialize the extension
function initExtension() {
  // Check if we're on a problem page
  if (!window.location.pathname.includes('/problems/')) {
    return;
  }
  
  // Start the extension functionality
  insertProblemRating();
  
  // Watch for navigation changes (SPA routing)
  let lastUrl = location.href;
  new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      if (url.includes('/problems/')) {
        setTimeout(insertProblemRating, 1000);
      }
    }
  }).observe(document, { subtree: true, childList: true });
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initExtension);
} else {
  initExtension();
}
