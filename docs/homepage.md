# Homepage

The home route is `app/page.tsx`.

The header places `public/logo.png` on the left and the menu item `Contatti` on the right. That item links to `#contatti` and scrolls to the footer. The scroll is smooth, and it is instant when the visitor prefers reduced motion. The footer closes every page with the contacts: `davidecuc@hotmail.it` and `346 703 6081`. The email opens a mail message. The telephone link is `tel:+393467036081`. The logo is `2.375rem` tall, and `1.625rem` on narrow screens. The file is the gold mark together with the words Studio Luce, on a black ground. The page background is `#5C0700`. The logo uses `mix-blend-mode: lighten`, so that black plate takes the page color and the gold mark stays.

Under the header, the hero heading is the single line `Studio Luce: L’Anima del Vetro`. Under the heading, the link `Collezione` scrolls to `#collezione`. The scroll is smooth, and it is instant when the visitor prefers reduced motion. The section background is `public/hero-applique.jpg`, a wall lamp under a painted frieze, cropped toward the lower right. A black veil at 68% opacity covers the photograph so the gold title stays in front.

Below the hero, `Artigianato Senza Tempo` is a two-column block. The copy sits on the left. The right column is `public/lampada-sospensione.jpg`, a blown-glass pendant lamp. The image is taken out of the document flow and cropped with `object-fit: cover`, so the column grows with the text and the photograph matches that height. Inside the left column, a bordered box titled `Il Segreto di Murano` uses a smaller heading than the section title. On a narrow screen the columns stack, with the text first, and the photograph keeps a 4:5 frame.

Under that block, the collection section shows a centered title and subtitle, then the cards loaded from `content/collezione/`. See [Collezione](collezione.md).

Framed controls, cards, and photographs share a slight corner, `0.5rem`. That covers the hero, the collection button, the Murano box, the craft photograph, the collection cards, the detail cover, the gallery frame, the thumbnails, and the lightbox controls. The logo and the text links stay square, because they are not framed blocks.

The section content fades in as it enters the viewport. See [Motion](motion.md).

The document language is Italian. The browser title is Studio Luce.
