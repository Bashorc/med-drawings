# med-drawings

Teaching drawings for medicine that work on a phone, in light and dark mode: ECG strips to scale, curves over time, body map, organ close-ups, mind maps, comparison cards and cause-and-effect chains. Every drawing has a **Test me** button that hides the answers.

Teaching drawings only. No patient data, not for diagnosis.

## Use

```html
<div id="md"></div>
<script src="https://cdn.jsdelivr.net/gh/Bashorc/med-drawings@main/med.js"></script>
<script>ecg({S:['normal','af','flutter']})</script>
```

| Call | Draws |
|---|---|
| `ecg({S:['af','vt']})` | ECG strips. Names: see `MED.ecg` |
| `curves('hbv')` | Course over time. Names: see `MED.curves` |
| `body({view:'trunk',S:[…]})` | Body or brain with cards joined to organs |
| `organ({view:'nephron',S:[…]})` | Structure inside an organ |
| `mind({root:'…',S:[…]})` | Mind map |
| `compare({names:['A','B'],rows:[…]})` | Two or more diseases side by side |
| `chain({src:'…'})` | Cause-and-effect chain (Mermaid) |

Options for all: `lang:'de'`, `key:{ABBR:'meaning'}`, `el` (target element), `note`.

The page has to define the colours used (`--surface-1`, `--text-primary`, `--bg-neutral` and so on), as Claude does for drawings in a chat.

## Credits

- Body and organ drawings are loaded from [EMBL-EBI anatomogram](https://github.com/ebi-gene-expression-group/anatomogram), CC BY 4.0, and recoloured.
- Chains are drawn with [Mermaid](https://mermaid.js.org), MIT.
