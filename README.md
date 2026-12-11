<p align="center"><img src="apps/site/public/brand/sarvvis-wordmark.webp" alt="SARVVIS" width="320"></p>

# SARVVIS: an AI front desk that answers your business's phone, in English and Spanish

![The demo in a terminal: an urgent AC call ends with an alert on the owner's phone](media/demo.svg)

*Playback recording: a scripted call to a made-up company, with scripted replies, run through the demo's real tools
and code path. No model was called. `npm run demo` talks to the real model.*

SARVVIS answers a business's phone the way a good front desk does: it knows the business, takes care of the caller,
files the job, and tells the owner right away when something is urgent. This repository is a public window into how
it is built.

## What's here, and what stays private

| Here | Stays private |
|---|---|
| `demo/`: a terminal chat with the front desk of a made-up AC company. The same idea as the product, small enough to read in one sitting. | The phone system: call handling, speech, the carrier connection. |
| `packages/glass/`: the glass style kit the website is drawn with. | The production AI brain and its full rulebook. |
| `apps/site/`: the website source ([sarvvis.ai](https://sarvvis.ai)), with contact details replaced by placeholders. | Billing, sign-up, the owner's console, and every customer's data. |
| `docs/architecture/`: plain-English write-ups of how it works and how we test. | Deploy scripts, keys, and our internal plans. |

## Try it in 3 commands

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/Raem-Ai/sarvvis-showcase.git && cd sarvvis-showcase/demo
npm install
npm run demo -- --playback
```

`--playback` plays a scripted call, so it needs no key and costs nothing. To talk to the real model, set your own
Anthropic API key, then run `npm run demo`:

```bash
export ANTHROPIC_API_KEY=your-key-here      # macOS and Linux
$env:ANTHROPIC_API_KEY = "your-key-here"    # Windows PowerShell
npm run demo
```

The demo uses `claude-sonnet-5-5` unless you set `SARVVIS_DEMO_MODEL`. Edit `demo/business.json` (hours, services,
area, fees) and the front desk's answers change with it. Ask it something that isn't in there, or ask what a repair
costs, and watch it refuse to make things up.

## How a call flows

```mermaid
flowchart LR
  caller["Caller"] --> line["The business's own number,<br/>forwarded"]
  line --> brain["AI brain:<br/>rules + business facts"]
  brain --> tools["Tools: take a message, file a request,<br/>check hours, flag urgent, end the call"]
  tools --> owner["Owner's phone:<br/>urgent alert"]
  brain --> caller
```

More in [docs/architecture/how-a-call-flows.md](docs/architecture/how-a-call-flows.md).

## The rules it lives by

1. **Never invent.** If the answer isn't in the business's own information, it says so and takes a message.
2. **Never state a price the business didn't give.** Listed fees only, and never a repair estimate.
3. **Safety first.** A gas smell, smoke, fire or a carbon monoxide alarm: get everyone out and call 911.
4. **Honest.** Asked whether it is a person, it says it is an automated assistant.
5. **Private.** One caller's details never go to another caller.
6. **One language per call, chosen by the caller.** Press 1 or 2; it never guesses.

The first two are [the two laws](docs/architecture/the-two-laws.md): every change is tested against them.

## How we build

A supervising AI model plans each piece with the owner and writes exact instructions. Separate AI build crews write
the code, tests first. Nothing ships until the supervisor has opened the real thing and looked at it: the running
program, the live page. A crew's report or screenshot is evidence about the work, never the work. Read
[how we test by sight](docs/architecture/how-we-test-by-sight.md).

## Contact

[sarvvis.ai](https://sarvvis.ai) · hello@sarvvis.ai

Built by [Carlos Garcia](https://carlosg.ai/about) at RAEM AI, Inc.

## License

The code is MIT licensed (see [LICENSE](LICENSE)). The SARVVIS name, logo and images are not; see [NOTICE](NOTICE).
