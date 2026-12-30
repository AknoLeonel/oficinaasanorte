# Oficina Asa Norte

Site estático, sem framework, publicado na Vercel a partir de `public/`.

```bash
npm run build    # gera public/*.html, sitemap, robots, llms.txt e vercel.json (sem dependências)
npm run serve    # http://localhost:4180, imitando a Vercel
npm install && npm run assets   # só quando trocar uma foto em src/fotos
```

- `src/site.mjs`: telefone, endereço, horário, nota do Google, serviços e perguntas. **Todo o conteúdo muda aqui.**
- `src/page.mjs`: templates e dados estruturados.
- `src/styles.css` e `src/main.js`: visual, motion e interações.
- `public/*.html`, `vercel.json`, `sitemap.xml` e `llms.txt` são gerados. Não edite à mão.

O build para se houver link quebrado, imagem ausente, título acima de 60 ou descrição acima de 160 caracteres.
Os endereços do site antigo (`/service_oil.html`, `/about`...) redirecionam para as páginas novas.
