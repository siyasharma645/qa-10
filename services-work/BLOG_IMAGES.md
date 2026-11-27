# Blog images

Each blog article now has its own image; no photo is shared between articles. Where no suitable photo exists, the card shows a plain branded tile instead of an unrelated picture.

Danika project photos (`project1`-`project4`, `waterHeater`, `drain`, `waterLines`) are real Danika work. All others are labelled on the card **Illustrative image · not a Danika project**.

## Image specification
- Every blog card image box is **3:2**; target file size **1200 × 800 px, WebP** (about 40-80 KB).
- Self-hosted images are built by `npm run images:blog` (`scripts/optimize-blog-images.mjs`): crop around a focal point, never stretch, never upscale. Output goes to `public/images/blog/`.
- To add a photo for a missing article: save it in `public/images/`, add it to `SOURCES` in the script (with a focal point) and to `src/data/blog-images.ts` (alt text describing what the picture shows), run the script, then set `image` on the post in `blog-posts.ts`. Use a source at least 1200 px wide.
- `plumberUnderSink` is only 736 px wide, so it is exported at its native 736 × 491 and is the one softer image. Replace it with a 1200 px-wide original when you can.
- The seven Danika project photos load from danikaplumbing.com; they are cropped to 3:2 by the card and served as WebP/AVIF by Next.js. Run `npm run images:fetch` if you want them self-hosted (then add them to `SOURCES`).

## Assigned (16)

| Article | Image key |
|---|---|
| Why Is My Shower Draining Slowly When Nothing Seems Clogged? | `cameraInspection` |
| How Often Should You Flush a Water Heater? | `waterHeaterTech` |
| Toilet Keeps Running After You Flush in Silver Lake: Causes, Fixes and When to Call | `toiletRepair` |
| What Mill Creek Homeowners Should Know About a Dishwasher Backing Up Into the Sink | `pipeRepair` |
| Where Is the Main Water Shut-Off Valve in an Everett Home? | `project3` |
| Why Is My Faucet Dripping? What That Sound Means in an Everett Home | `faucetRepair` |
| How Often Should Silver Firs Homes Clean Their Drains? | `drainSnake` |
| Is Water in Your Crawl Space Normal in Everett? | `project1` |
| Why Is My Water Heater Not Heating in Silver Lake, Everett? | `project2` |
| Why Does My Toilet Keep Clogging? An Everett Plumber’s Guide | `drain` |
| Water Heater Leaking: the Harbour Pointe and Old Town Mukilteo Version | `project4` |
| Garbage Disposal Not Working in Pinehurst-Beverly Park? | `underSinkRepair` |
| Repair or Replace a Water Heater: the Cascade View Version | `waterHeater` |
| Sewer Smell in House: Common Causes and Quick Solutions | `plumberUnderSink` |
| Guide to Repiping a House in Everett (And When You Actually Need It) | `waterLines` |
| Hydro Jetting or Snaking: What a Silver Firs Drain Needs | `drainJetting` |

## Missing images (29)

Add the photo to `src/data/images.json` (or `public/images/`), then set `image` on the post in `src/data/blog-posts.ts` and delete its `imageNeeded` line.

| Article | Image needed |
|---|---|
| Will Frozen Pipes Thaw on Their Own, or Should You Step In? | A frozen or burst copper/PEX pipe (frost on a pipe, or a split pipe section). |
| What Lowell Homeowners Should Know About a Sump Pump That Keeps Running | A residential sump pump in its basin or crawl-space pit. |
| Is Brown Water From Your Everett Taps Safe to Use — and How Long Until It Clears? | Brown or rust-coloured water running from a tap into a clear glass or white sink. |
| Washing Machine Drain Overflow in Ash Way, Lynnwood: Causes, Fixes and When to Call | A washing-machine drain standpipe or laundry box, ideally overflowing or being cleared. |
| Rotten Egg Hot Water in Seattle Hill: Causes and Fixes | A water heater anode rod being inspected or replaced, or a hot-water tap with a glass of discoloured water. |
| How Can You Tell If You Have a Gas Leak in Your Everett Home? | A residential gas line, gas meter or gas shut-off valve (a gas appliance connection). The previous electrical-panel photo was unrelated. |
| What Casino Road Homeowners Should Know About Banging Pipes | Exposed water pipes in a basement or crawl space with loose straps or hangers, or a water hammer arrestor. |
| Toilet Leaking at the Base in Meadowdale: Causes, Fixes and When to Call | A toilet base with water or a wax-ring seal at the floor, or a toilet being reset. |
| Whole-House Water Pressure Suddenly Low in Mukilteo: Causes, Fixes and When to Call | A pressure gauge or pressure-reducing valve at the main water line. |
| Is Water Leaking Behind a Wall in Your Mill Creek Home? | A water-stained or bubbling wall or ceiling, or a plumber opening a wall at a leak. |
| Why Is My Toilet Gurgling in Everett? Causes and Fixes | A toilet bowl with a plumber checking the drain or vent (a roof vent stack also works). |
| Water Heater Making Noise: The Martha Lake Version | A tank water heater with its sediment drain valve, or a tank being flushed or inspected (distinct from the flushing-article photo). |
| How Long Does a Sump Pump Last in Marysville, WA? | A sump pump removed from its pit or being replaced (a different image from the other sump pump article). |
| Water Heater Repair Cost: The Mill Creek Version | A plumber assessing or repairing a water heater (thermostat, element, burner or valves), distinct from the other water-heater photos. |
| How to Unclog a Toilet Without a Plunger: 6 Ways Using Common Household Items | A toilet bowl with a clog being cleared (closet auger or household-item method). |
| The 3 Plumbing Systems In Every Everett Home (And Why The Wet Side Of Snohomish County Beats Them Up) | A diagram or photo showing the supply, drain-waste-vent and fixture systems of a home. |
| Signs of an Underground Water Leak in Silver Firs, Snohomish | A wet patch or sinkhole in a lawn or driveway above a buried water line, or a water meter with a leak indicator. |
| Why Does a Tankless Water Heater Go Cold in Meadowdale? | A wall-mounted tankless water heater. |
| What to Do If Your Main Water Line is Leaking in Everett (Step-by-Step) | An exposed main water line with a leak, or a main line repair under way. |
| Reasons for Low Water Pressure in the Kitchen Sink (And How to Fix It) | A kitchen faucet aerator being removed or cleaned (distinct from the dripping-faucet photo). |
| Ways to Keep Water in a Bathtub with a DIY Drain Stopper | A bathtub drain with a missing stopper, or a stopper in place. |
| Draining a Plumbing System: The Mill Creek Version | A main shut-off valve with a hose-bib drain, or insulated pipes ready for winter. |
| Drain Cleaning Cost: The Silver Lake, Everett Version | A plumber with a drain machine at a cleanout (distinct from the other drain photos). |
| How to Design a French Drain System That Actually Works in Everett | A French drain trench with perforated pipe and gravel. |
| Gas vs Electric Water Heaters: The Casino Road Version | A gas water heater and an electric water heater side by side, or a gas water heater with its flue. |
| Can You Use Drain Cleaner in a Toilet? The Martha Lake Answer | A clogged toilet bowl, with a drain-cleaner bottle shown as a caution (no visible brand). |
| What Temperature Should Your Mukilteo Tankless Water Heater Be Set To? | A tankless water heater temperature controller or display (distinct from the other tankless photo). |
| Why Is Your Water Bill Suddenly High in Mill Creek? | A residential water meter, ideally showing the leak indicator. |
| Seattle Plumbing Code 2025: What Changed and What It Means for Everett Homeowners | A plumbing inspection, or a code-compliant pipe installation being reviewed. |
