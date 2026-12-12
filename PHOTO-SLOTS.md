# Photo slots

Each product in `data.js` names a photo in `img/`. Replace the file, keep the name, and the
shop updates. All product photos are **900 x 900 JPEG**; the hero is **800 x 1000**.

The images shipped now are studio-style illustrations made for the demo. They are honest
stand-ins: the shop's own photos should go in their place before this is shown to customers.

## Why the file names start with a number

GitHub's upload page renames every uploaded file with a running index, so the files arrived
as `1-hero.jpg`, `2-dry-adult.jpg` and so on. The numbers mean nothing beyond upload order.
The mapping from product to file lives in `data.js` (`img:` on each product), so a file can
be renamed by editing that one string.

| File | Product |
| --- | --- |
| `img/1-hero.jpg` | Top of the page, the cat in the arch |
| `img/2-dry-adult.jpg` | Adult chicken, dry food |
| `img/3-dry-kitten.jpg` | Kitten chicken, dry food |
| `img/4-dry-indoor.jpg` | Indoor & sterilised turkey |
| `img/5-dry-fish.jpg` | Adult ocean fish |
| `img/6-wet-tuna.jpg` | Tuna in jelly, 80 g |
| `img/7-wet-chicken.jpg` | Chicken & liver pâté, 80 g |
| `img/8-wet-variety.jpg` | Twelve-can variety box |
| `img/9-litter-bentonite.jpg` | Bentonite clumping litter, 10 L |
| `img/10-litter-tofu.jpg` | Tofu litter, 6 L |
| `img/11-litter-silica.jpg` | Silica crystal litter, 3.8 L |
| `img/12-box-open.jpg` | Open litter box with rim and scoop |
| `img/13-box-hooded.jpg` | Hooded litter box with filter |
| `img/14-box-scoop.jpg` | Steel litter scoop |
| `img/15-toy-wand.jpg` | Feather wand |
| `img/16-toy-tunnel.jpg` | Collapsible tunnel |
| `img/17-toy-track.jpg` | Ball track |
| `img/18-gear-collar.jpg` | Breakaway collar |
| `img/20-gear-harness.jpg` | Harness and leash |
| `img/21-gear-brush.jpg` | De-shedding brush |
| `img/22-gear-bowls.jpg` | Ceramic bowl pair |
| `img/23-travel-soft.jpg` | Soft carrier bag |
| `img/24-travel-hard.jpg` | Hard carrier, medium |

## Shooting them

Square, one product, warm daylight, plain light background. Anything consistent works: the
grid reads as a set because every tile is cropped square and the same size, not because the
backgrounds match exactly.

Two rules that matter more than the lighting:

1. No text or logos on the packaging in the shot. A branded bag photographed today is the
   wrong bag next month.
2. Shoot the thing that is sold. The bowl of kibble, not a bag of kibble: it stays accurate
   when the supplier changes.

If a file is missing, the card still renders; the image area just stays empty. Nothing
breaks.
