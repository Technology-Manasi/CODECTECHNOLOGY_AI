import pandas as pd
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

import re

# CLEANING FUNCTION (same as Flask)
def clean_text(text):
    text = text.lower()
    text = re.sub(r"http\S+", "", text)
    text = re.sub(r"[^a-zA-Z ]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()
df = pd.read_csv("spam.csv", encoding="latin1")

df = df[['v1', 'v2']]
df.columns = ['label', 'text']

# REMOVE BLANK OR NULL TEXTS
df = df.dropna(subset=['text'])

# Optional: remove extra spaces
df['text'] = df['text'].astype(str).str.strip()

X = df['text']
y = df['label']

tfidf = TfidfVectorizer()
X_tfidf = tfidf.fit_transform(X)

model = MultinomialNB()
model.fit(X_tfidf, y)

pickle.dump(tfidf, open("vectorizer.pkl", "wb"))
pickle.dump(model, open("model.pkl", "wb"))

print("Training successful!")
