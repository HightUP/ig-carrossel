# ig-carrossel

Template + export headless do carrossel Instagram **@thalison.ia** (marca **High Up**),
usado pela rotina agendada "IG Carrossel Autonomo" (claude.ai/code/routines).

## Como funciona

1. `template.html` — carrossel autocontido. Conteúdo dos slides vive no array
   `SLIDES` dentro do `<script>` no fim do arquivo. Layout/paleta/fonte não mudam
   entre rodadas — só o conteúdo desse array.
2. `export.mjs` — abre o `template.html` num Chromium headless (Playwright) e
   tira screenshot de cada `.slide` (1080x1350) direto pra JPEG. Não depende de
   clique nem de UI — roda 100% via linha de comando.
3. As imagens exportadas são commitadas em `assets/<YYYY-MM-DD>/slide-N.jpg` e
   servidas publicamente via `raw.githubusercontent.com` (a Graph API do
   Instagram exige URL pública pra buscar a imagem).

## Rodar localmente

```bash
npm install
npx playwright install chromium   # baixa o binário do Chromium (~300MB, uma vez)
node export.mjs template.html output
```

Gera `output/slide-1.jpg` … `slide-N.jpg`.

## Paleta (marca High Up)

| Uso | Cor |
|---|---|
| Fundo principal | `#0D0D0F` (grafite) |
| Base institucional | `#0A1A2E` (azul profundo) |
| Destaque / CTA | `#2563EB` (azul elétrico) |
| Acento tecnológico | `#00E5FF` (ciano) |
| Texto | `#E6E8EC` (branco prateado) |

Tipografia: **Sora** (títulos) / **Inter** (corpo).
