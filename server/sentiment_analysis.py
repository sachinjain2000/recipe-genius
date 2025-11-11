#!/usr/bin/env python3
"""
Sentiment Analysis Service using DistilBERT
Lightweight model optimized for CPU inference
"""

import json
import sys
from transformers import pipeline

# Global model instance (lazy loaded)
_sentiment_analyzer = None

def get_analyzer():
    """Lazy load the sentiment analysis model"""
    global _sentiment_analyzer
    if _sentiment_analyzer is None:
        # Using distilbert-base-uncased-finetuned-sst-2-english
        # This is a lightweight model (268MB) optimized for sentiment analysis
        # Runs efficiently on CPU without GPU requirements
        _sentiment_analyzer = pipeline(
            "sentiment-analysis",
            model="distilbert-base-uncased-finetuned-sst-2-english",
            device=-1  # Force CPU usage
        )
    return _sentiment_analyzer

def analyze_sentiment(text):
    """
    Analyze sentiment of the given text
    
    Args:
        text: String to analyze
        
    Returns:
        dict with sentiment label and score
    """
    if not text or not text.strip():
        return {
            "sentiment": "neutral",
            "score": 0.0,
            "emotions": []
        }
    
    analyzer = get_analyzer()
    
    # Truncate text if too long (model has 512 token limit)
    max_length = 500
    if len(text) > max_length:
        text = text[:max_length]
    
    try:
        result = analyzer(text)[0]
        
        # Map labels to our format
        label = result['label'].lower()
        score = result['score']
        
        # Convert to our sentiment categories
        if label == 'positive':
            sentiment = 'positive'
        elif label == 'negative':
            sentiment = 'negative'
        else:
            sentiment = 'neutral'
        
        # Simple emotion mapping based on sentiment and score
        emotions = []
        if sentiment == 'positive':
            if score > 0.9:
                emotions = ['joy', 'excitement']
            elif score > 0.7:
                emotions = ['happiness', 'contentment']
            else:
                emotions = ['optimism']
        elif sentiment == 'negative':
            if score > 0.9:
                emotions = ['sadness', 'distress']
            elif score > 0.7:
                emotions = ['worry', 'concern']
            else:
                emotions = ['unease']
        else:
            emotions = ['calm', 'neutral']
        
        return {
            "sentiment": sentiment,
            "score": round(score, 4),
            "emotions": emotions
        }
    except Exception as e:
        print(f"Error analyzing sentiment: {e}", file=sys.stderr)
        return {
            "sentiment": "neutral",
            "score": 0.0,
            "emotions": [],
            "error": str(e)
        }

def main():
    """CLI interface for sentiment analysis"""
    if len(sys.argv) < 2:
        print("Usage: python3 sentiment_analysis.py <text>", file=sys.stderr)
        sys.exit(1)
    
    text = sys.argv[1]
    result = analyze_sentiment(text)
    print(json.dumps(result))

if __name__ == "__main__":
    main()
