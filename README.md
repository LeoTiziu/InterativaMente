# InterativaMente — site

Site institucional da **InterativaMente — Educação e Tecnologia**: estático (HTML, CSS e JS), sem framework, pronto para o GitHub Pages.

**Prévia:** https://leotiziu.github.io/InterativaMente/

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home: lente de Realidade Aumentada no hero, pilares, kit, soluções por público, diferenciais, playground dos 17 ODS e validação em sala |
| `solucao.html` | A Trilha do Saber: kit, como funciona uma aula, ciclo bimestral, pilares da educação e FAQ |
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

## Publicar no GitHub Pages

1. Faça o push para a branch `main`.
2. No GitHub, vá em **Settings → Pages → Build and deployment**, escolha **Deploy from a branch**, depois **main** e **/(root)**.
3. Em 1 ou 2 minutos, o site aparece em `https://leotiziu.github.io/InterativaMente/`.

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
