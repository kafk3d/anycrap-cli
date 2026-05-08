# anycrap

CLI for the [Anycrap API](https://anycrap.shop/developers) — 35,000+ absurdist AI-generated product concepts in your terminal.

```
npx anycrap random
```

```
  Thought-Cancelling Headphones  gadgets, anti-productivity

  Headphones that don't just block sound — they block thoughts.

  → anycrap.shop/products/thought-cancelling-headphones
```

## Setup

Get a free API key at [anycrap.shop/developers](https://anycrap.shop/developers), then:

```bash
npx anycrap key ak_your_key_here
```

Or set the environment variable:

```bash
export ANYCRAP_API_KEY=ak_your_key_here
```

## Commands

```bash
anycrap random                        # one random product
anycrap random -n 5                   # five random products
anycrap random -c food                # random from a category
anycrap search "underwater"           # search by name
anycrap search "toilet" -c self-care  # search within a category
anycrap get dehydrated-water          # product by slug
anycrap categories                    # list all categories
```

All commands support `--json` for piping:

```bash
anycrap random --json | jq '.[] | .name'
```

## Install globally

```bash
npm i -g anycrap
```

## Categories

`gadgets` `useless` `gifts` `quantum` `anti-productivity` `supernatural` `diy` `food` `normal` `wearables` `weapons-tools` `home-furniture` `pop-culture` `books` `toys` `vehicles` `self-care` `outdoor` `creatures` `music` `poo` `stuff` `anycrap`

## License

MIT
