// ====================
// Cache Helpers
// ====================

function createCacheKey(index){

    return (
        location.pathname +
        "_para_" +
        index
    );

}

async function getCachedTranslation(
    cacheKey
){

    const cached =
    await chrome.storage.local.get(
        cacheKey
    );

    return cached[cacheKey];

}

async function saveCachedTranslation(
    cacheKey,
    translation
){
    
    await chrome.storage.local.set({
        [cacheKey]:
        translation
    });

}