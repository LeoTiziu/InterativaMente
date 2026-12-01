# InterativaMente — site

Site institucional da **InterativaMente — Educação e Tecnologia**: estático (HTML, CSS e JS), sem framework, pronto para o GitHub Pages.

**Prévia:** https://leotiziu.github.io/InterativaMente/

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home: lente de Realidade Aumentada no hero, pilares, kit, soluções por público, diferenciais, playground dos 17 ODS e validação em sala |
| `solucao.html` | Trilha do Saber (escolas públicas e privadas): kit, como funciona uma aula, ciclo bimestral, pilares da educação e FAQ |
| `matematica-estrelar.html` | Matemática Estrelar: app para pais e famílias (Google Play) |
| `guardabus.html` | GuardaBus: segurança em frotas de ônibus escolares (visão computacional, LoRaWAN, combustível) |
| `prefeituras.html` | Solução para redes municipais |
| `escolas.html` | Solução para gestão e coordenação |
| `professores.html` | Solução para professores |
| `familias.html` | Página para pais e responsáveis |
| `sobre.html` | História, trajetória, reconhecimento e equipe |
| `contato.html` | Orçamento, WhatsApp, e-mail e mapa |

## Como editar

O conteúdo fica em `src/`. Os arquivos `.html` da raiz são **gerados**, então não edite esses diretamente.

```
src/config.mjs          ← telefone, e-mail, links, URL do site e domínio
src/layout.mjs          ← cabeçalho, menu, rodapé e CTA comuns
src/pages/home.mjs      ← home
src/pages/audience.mjs  ← prefeituras, escolas, professores, famílias
src/pages/other.mjs     ← a Trilha, sobre, contato, 404
src/pages/products.mjs  ← Matemática Estrelar e GuardaBus
src/art.mjs             ← ilustrações SVG dos produtos
conteudo/               ← depoimentos, vídeos e notícias para atualizar o site
assets/css/style.css    ← design system (cores, tipografia, componentes)
assets/js/main.js       ← scroll suave, cursor, menu, animações, transição de pixels
assets/js/hero.js       ← lente de Realidade Aumentada do hero
assets/js/ods.js        ← playground dos 17 ODS (física + som)
assets/img/             ← imagens otimizadas
```

Depois de editar, gere as páginas (precisa do Node 18 ou superior):

```bash
node build.mjs
```

Para ver no computador:

```bash
python -m http.server 8000   # depois abra http://localhost:8000
```

## Idiomas (PT · EN · ES)

O site é gerado em 3 idiomas: português na raiz, inglês em `/en/` e espanhol em `/es/`. Cada versão tem URLs próprias, `hreflang` e sitemap com alternativas de idioma, para o Google indexar cada idioma separadamente.

- O conteúdo é escrito **em português** em `src/`.
- As traduções ficam em `i18n/en.json` e `i18n/es.json` (texto em PT → tradução).
- Ao rodar `node build.mjs`, o build avisa quantos textos ficaram sem tradução. Para ver a lista: `node build.mjs --missing`.
- Depois de mudar textos em `src/`, rode `node build.mjs --extract` para atualizar `i18n/_textos.json` e acrescente as traduções novas nos dois JSON.
- Nomes de marca (Trilha do Saber, Matemática Estrelar, GuardaBus) ficam iguais em todos os idiomas.
- Visitantes com o navegador em inglês ou espanhol veem um aviso discreto sugerindo a versão no idioma deles (sem redirecionamento forçado, para não prejudicar o SEO).

## Publicar no GitHub Pages

O Pages publica direto da branch `main` (**Settings → Pages → Deploy from a branch → main / root**, já configurado). Os `.html` gerados ficam no repositório, então:

1. Edite em `src/` e rode `node build.mjs`.
2. Faça commit e push.
3. Em 1 ou 2 minutos, o site é atualizado em `https://leotiziu.github.io/InterativaMente/`. Dá para acompanhar em **Actions → pages build and deployment**.

## Trocar para o domínio www.interativamente.com

1. Em `src/config.mjs`, altere:
   ```js
   export const SITE_URL = "https://www.interativamente.com/";
   export const CUSTOM_DOMAIN = "www.interativamente.com";
   ```
2. Rode `node build.mjs`. O arquivo `CNAME` é criado. Depois faça commit e push.
3. No provedor de DNS do domínio (onde hoje aponta para o Google Sites):
   - **CNAME** `www` → `leotiziu.github.io`
   - **A** `@` (domínio raiz) → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - (opcional, IPv6) **AAAA** `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Remova os registros antigos do Google Sites para `www`.
4. Em **Settings → Pages**, confirme o domínio personalizado e marque **Enforce HTTPS** (o certificado pode levar até 24 h).

Os caminhos do site são todos relativos, então o mesmo código funciona tanto em `/InterativaMente/` quanto na raiz do domínio.

## Tecnologias

- [GSAP 3.12](https://gsap.com/) + ScrollTrigger: animações
- [Lenis 1.1](https://lenis.darkroom.engineering/): scroll suave
- Fontes do Google: Bricolage Grotesque e DM Sans
- Canvas 2D + Web Audio API: lente de RA e playground dos ODS (sem bibliotecas)
- Acessibilidade: respeita `prefers-reduced-motion`, navegação por teclado, textos alternativos e link "pular para o conteúdo"
