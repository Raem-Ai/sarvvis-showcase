# How a call flows

1. **The business keeps its number.** The owner forwards their existing business line to SARVVIS. Callers dial the
   number they already know.
2. **The caller picks a language.** A short menu: press 1 for English, 2 for Spanish. Language is a menu choice on
   purpose. We tried letting the system guess the language from speech, and in our own test calls the guess was wrong too
   often, so a conversation now runs in one language from start to finish.
3. **Speech becomes text, and text becomes speech.** The caller's words are transcribed as they talk, and the AI
   brain's replies are spoken back.
4. **The AI brain answers as the business.** Every reply is written from three things: a rulebook all businesses
   share, the business's own facts (hours, services, area, fees), and what the caller has said so far.
5. **Tools do the work.** When the caller needs something done, the brain uses a tool: take a message, file a service
   request, check the hours, flag an urgent job, end the call.
6. **The owner hears about it.** An urgent job sends a text alert to the owner's phone while the call is still going.
   Everything else waits in the owner's console.

## How the demo maps to this

The terminal demo in `demo/` keeps steps 2, 4, 5 and 6, and swaps the phone for a chat.

| The product | The demo |
|---|---|
| The language menu | "Press 1 for English. Para español, oprima 2" |
| The business's facts, learned from its website and its owner | `demo/business.json`, edited by hand |
| The shared rulebook | `demo/src/rulebook.ts`, a short version written for this showcase |
| Tools | `demo/src/tools.ts`: the same five ideas, kept in memory |
| The owner's text alert | A yellow "Owner's phone:" line |
