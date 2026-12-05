# Ask-The-Truck
## How it works
1. My page sends my question to proxy-key on Render (POST /chat).
2. proxy-key adds my secret key and asks Gemini.
3. proxy-key sends back only the answer. My page shows it.

## Where the key is
The key is a Render environment variable (GEMINI_API_KEY).
It is NOT in this repo, NOT in my page, and NOT in the browser.
I checked: searching this repo for "AIza" finds nothing.

## Links
- Live site: https://jessparker66.github.io/ask-the-truck/
- proxy-key: https://proxy-key-fl7f.onrender.com