# CristianoRC.Github.io

[![Build e deploy no GitHub Pages](https://github.com/CristianoRC/CristianoRC.Github.io/actions/workflows/deploy.yaml/badge.svg?branch=main)](https://github.com/CristianoRC/CristianoRC.Github.io/actions/workflows/deploy.yaml)

Site pessoal de Cristiano Raffi Cunha: <https://www.cristianoprogramador.com/>

Feito com [Hugo](https://gohugo.io/), sem tema externo e sem bibliotecas de JavaScript.

## Rodar localmente

```bash
hugo server
```

## Onde editar

| O quê | Onde |
| --- | --- |
| Experiências, palestras, vídeos, cursos, artigos, laboratórios | `data/*.yaml` |
| Textos, títulos e descrições de cada página | `content/*.md` |
| Página inicial | `layouts/home.html` |
| Dados estruturados (Schema.org) | `layouts/_partials/schema.html` |
| Cores e estilos | `assets/css/main.css` |

O deploy acontece a cada push na `main`.
