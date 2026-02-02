import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import ArticleCard from './components/ArticleCard';
import LoadingSpinner from './components/LoadingSpinner';
import { WikiPage } from './types';
import { fetchSeedTitles, fetchArticleDetails } from './services/wikiService';

// Increased batch size to ensure that after filtering (invalid pages, stubs), 
// we still have a good number of valid articles to show.
const CANDIDATE_BATCH_SIZE = 12; 
const MIN_INITIAL_ARTICLES = 5;

const App: React.FC = () => {
  const [articles, setArticles] = useState<WikiPage[]>([]);
  const [seedQueue, setSeedQueue] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  
  // Ref for the bottom of the list to trigger infinite scroll
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  // Ref to track initialized state to prevent double-fetching in StrictMode
  const initialized = useRef(false);

  // Core logic to start a fresh feed
  const startFreshFeed = useCallback(async () => {
    setIsLoading(true);
    // Clear existing content to give a "refresh" feel
    setArticles([]); 
    setSeedQueue([]);

    try {
        let currentQueue = await fetchSeedTitles();
        let validArticles: WikiPage[] = [];
        let attempts = 0;

        // Keep fetching until we satisfy the minimum article count
        while (validArticles.length < MIN_INITIAL_ARTICLES && attempts < 5) {
          
          // If queue runs dry during init (rare), refill it
          if (currentQueue.length < CANDIDATE_BATCH_SIZE) {
            const moreSeeds = await fetchSeedTitles();
            currentQueue = [...currentQueue, ...moreSeeds];
          }

          const batchTitles = currentQueue.slice(0, CANDIDATE_BATCH_SIZE);
          // Remove used titles from our local temp queue
          currentQueue = currentQueue.slice(CANDIDATE_BATCH_SIZE);
          
          const details = await fetchArticleDetails(batchTitles);
          validArticles = [...validArticles, ...details];
          attempts++;
        }
        
        setArticles(validArticles);
        setSeedQueue(currentQueue);
    } catch (e) {
        console.error("Initialization failed", e);
    } finally {
        setIsLoading(false);
    }
  }, []);

  // 1. Initial Load
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    startFreshFeed();
  }, [startFreshFeed]);

  // 2. Function to load more articles
  const loadMore = useCallback(async () => {
    if (isFetchingMore) return;

    setIsFetchingMore(true);

    try {
      let currentQueue = [...seedQueue];
      
      // If queue is running low, fetch more seeds
      if (currentQueue.length < 30) {
        const newSeeds = await fetchSeedTitles();
        currentQueue = [...currentQueue, ...newSeeds];
      }

      const nextBatchTitles = currentQueue.slice(0, CANDIDATE_BATCH_SIZE);
      const remainingQueue = currentQueue.slice(CANDIDATE_BATCH_SIZE);
      
      // Update queue state immediately
      setSeedQueue(remainingQueue);

      const newArticles = await fetchArticleDetails(nextBatchTitles);
      
      setArticles(prev => [...prev, ...newArticles]);

    } catch (error) {
      console.error("Failed to load more articles", error);
    } finally {
      setIsFetchingMore(false);
    }
  }, [isFetchingMore, seedQueue]);

  // 3. Intersection Observer for Infinite Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && !isFetchingMore && articles.length > 0) {
          loadMore();
        }
      },
      {
        root: null, // viewport
        rootMargin: '600px',
        threshold: 0.1,
      }
    );

    const sentinel = bottomSentinelRef.current;
    if (sentinel) {
      observer.observe(sentinel);
    }

    return () => {
      if (sentinel) observer.unobserve(sentinel);
    };
  }, [loadMore, isLoading, isFetchingMore, articles.length]);

  return (
    <div className="min-h-screen bg-paper font-serif selection:bg-stone-200">
      <Header onRefresh={startFreshFeed} isLoading={isLoading} />

      <main className="container mx-auto px-4 pb-20">
        
        {/* Intro / Welcome Message */}
        {isLoading && articles.length === 0 && (
          <div className="text-center py-20 animate-pulse">
            <h2 className="text-xl text-stone-400 italic">Curating the unusual...</h2>
          </div>
        )}

        {/* Article List */}
        <div className="flex flex-col">
          {articles.map((article) => (
            <ArticleCard key={`${article.pageid}-${article.title}`} article={article} />
          ))}
        </div>

        {/* Bottom Sentinel & Loading State */}
        <div ref={bottomSentinelRef} className="h-24 w-full flex items-center justify-center opacity-80">
           {(isLoading || isFetchingMore) && articles.length > 0 && <LoadingSpinner />}
        </div>

      </main>
    </div>
  );
};

export default App;