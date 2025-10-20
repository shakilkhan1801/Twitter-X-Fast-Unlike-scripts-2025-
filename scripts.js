/*
Twitter/X Fast Unlike All - Smooth Scroll Version (2025)
Unlikes all your liked tweets
Unlike 1 → Scroll 1 post smoothly
https://github.com/shakilkhan1801/Twitter-X-Fast-Unlike-scripts-2025-.git
*/

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const scrollOnePost = async () => {
  window.scrollBy({ top: 500, behavior: 'smooth' });
  await wait(600);
};

const findUnlikeButton = () => {
  const unlikeSelectors = [
    '[data-testid="unlike"]',
    '[aria-label*="Unlike"]',
    '[aria-label*="Liked"]'
  ];
  
  for (let selector of unlikeSelectors) {
    const buttons = document.querySelectorAll(selector);
    for (let btn of buttons) {
      if (btn.offsetParent !== null) {
        return btn;
      }
    }
  }
  
  return null;
};

const removeTweet = (button) => {
  try {
    let tweet = button.closest('article[data-testid="tweet"]');
    if (tweet) {
      let current = tweet;
      for (let i = 0; i < 10; i++) {
        current = current.parentElement;
        if (!current || current.tagName === 'BODY') break;
        
        if (current.getAttribute('data-testid') === 'cellInnerDiv') {
          current.remove();
          return;
        }
      }
      tweet.remove();
    }
  } catch (e) {
    console.error('Error removing tweet:', e);
  }
};

const unlikeAll = async () => {
  console.log('🚀 Unlike All Started!');
  console.log('⚠️  Make sure you are on /likes page!\n');
  
  let totalUnliked = 0;
  let attempts = 0;
  let consecutiveNoUnlike = 0;
  const maxAttempts = 1000;
  const maxNoUnlike = 20;
  
  while (attempts < maxAttempts && consecutiveNoUnlike < maxNoUnlike) {
    attempts++;
    
    try {
      const unlikeButton = findUnlikeButton();
      
      if (!unlikeButton) {
        consecutiveNoUnlike++;
        console.log(`⚠️ No unlike button (${consecutiveNoUnlike}/${maxNoUnlike})`);
        await scrollOnePost();
        continue;
      }
      
      try {
        unlikeButton.click();
        totalUnliked++;
        consecutiveNoUnlike = 0;
        console.log(`❤️ Unliked #${totalUnliked}`);
        await wait(400);
        
        removeTweet(unlikeButton);
        await scrollOnePost();
        
      } catch (e) {
        console.error('Error unliking:', e.message);
        await wait(300);
      }
      
      const delay = 400 + Math.random() * 300;
      await wait(delay);
      
      if (totalUnliked > 0 && totalUnliked % 10 === 0) {
        console.log(`⚡ Progress: ${totalUnliked} unliked`);
      }
      
      document.querySelectorAll('[data-testid="sidebarColumn"] > div').forEach(div => {
        div.style.display = 'none';
      });
      
    } catch (error) {
      console.error(`Error at attempt #${attempts}:`, error.message);
      await wait(1000);
    }
  }
  
  console.log(`\n🎉 DONE!`);
  console.log(`❤️ Total unliked: ${totalUnliked}`);
  console.log(`🔄 Total attempts: ${attempts}`);
  
  if (totalUnliked === 0) {
    console.log('\n⚠️ No likes found. Make sure you are on /likes page');
  } else {
    console.log('\n✨ All done!');
  }
};

setTimeout(() => {
  unlikeAll().catch(e => console.error('Fatal error:', e));
}, 2000);
