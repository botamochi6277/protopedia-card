# ProtoPedia Card

[![Build and deploy pages](https://github.com/botamochi6277/protopedia-card/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/botamochi6277/protopedia-card/actions/workflows/pages.yml)

Card Generator to make caption cards of the prototypes easily.
This project is powered by [ReactJS](https://react.dev), [MUI](https://mui.com), and [ProtoPedia API Ver 2.0](https://protopediav2.docs.apiary.io/).

## How to Run in developing environment

1. download codes

```bash
git clone https://github.com/botamochi6277/protopedia-card.git
code protopedia-card
```

2. install dependencies

```bash
npm install
```

3. run pages in development mode

```javascript
npm run dev
```

## Limitations

ProtoPedia API Ver 2.0 returns only one image of a prototype, the main image (`mainUrl`).
The images `image1`-`image5` and the system image (`systemImage`) of API Ver 1.0 are not available.

- The figure of the system structure can not be fetched, so the system structure card has no figure.
- Images written in the markdown text (the system description and the story) are shown as they are.
- Long texts may be cut off. In the prototype #3124 the system description returned by the API ended at its 2000th character, in the middle of an image link, although the ProtoPedia page shows the whole text (3860 characters).
  Contents after the cut (images, diagrams such as [mermaid.ink](https://mermaid.ink) ones, and so on) are not shown.
  Put important figures near the beginning of the text.

## Notes

- [Maker Faire のブースの作り方（よりよい来場者とのコミュニケーションのために）](https://makezine.jp/blog/2014/05/tips-for-makers-the-basics-of-boothing.html)
- [Maker Faire や NT で使える！ 展示会で楽しく触れ合える作品を展示する 7 つのコツ](https://fabcross.jp/category/make/20240918_exhibition_7tips.html)
