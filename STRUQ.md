# STRUQ.md: FiveFolds
Brief: Remake the FiveFolds developer portfolio in English using Struq and the supplied FF artwork.
Hand: 43ic3k
Idea: material: The FF artwork is a paper cover for tools two developers actually use, and each fold opens a different piece of their work.
Passed over: leftover: Small utilities are what remains after recurring problems are removed. / scale: See the internet through the direct messages, servers and channels of its everyday users.
Signature: The supplied FF print opens like a folded cover -> own scene: Folded Cover with the supplied artwork and layered 2D paper masks -> 0 to 0.25 the cover settles and reveals the complete mark, 0.25 to 0.65 the fold opens onto the project spread, 0.65 to 1.0 the paper crease returns as a rule above the email.
Subject: The developer team and Mochi, Ancord and GoFiveChat -> shown by: the supplied brand art, the existing project descriptions and links, and typographic compositions built in code from confirmed project details.
Unlike: A symmetrical row of three cards and a small framed logo beside type -> a full-bleed FF cover opens onto a paper spread with three distinct compositions.
Language: weight (paper panels settle into place with time to read; cut feels too abrupt and curtain suggests fabric; temperament: weighted)
Motif: frame: the folded paper edge starts as the cover mask, divides the project spread and closes as a rule above the email.
Lexicon: self-hosted, client, channel, tools
Palette: terracotta-sand (brand override: paper cream and dark ink sampled from the artwork, with its mint, coral, lilac and apricot in selected details)
Type: geometric-modern: existing Fraunces + Plus Jakarta Sans (brand faces suit the printed mark and readable project text)
Images: supplied FF artwork, with no stock photos needed
Centerpiece: own scene: Project Spread (loud): a single unfolding spread gives each of the three projects its own panel and shows the confirmed spaces it works in.
Tone arc: paper, paper, paper, ink, paper, paper, paper
Storyboard:
1. Arrival (frame) preloader-stack | lands on: the supplied FF artwork coming into view on the paper cover
2. Opening (loud) own scene: Folded Cover because the supplied FF lettering can carry the first viewport | on screen: FiveFolds, the site's existing introduction and Projects link beside the mark | enters: the stacked cover settles to reveal the whole artwork | hands over: the bottom fold rises into the work index
3. Index (quiet) own scene: WorkIndex because visitors should be able to jump to any of the three projects | on screen: Mochi, Ancord and GoFiveChat as distinct anchor links | enters: the paper rule draws in | hands over: plain scroll into the spread
4. Centerpiece (loud) own scene: Project Spread because these tools need room for their different use cases | on screen: the three names, copy, stacks and verified repository links set as a paper spread | enters: panels unfold as the visitor scrolls | hands over: the final fold becomes a page rule
5. About (quiet) own scene: About because the portfolio should credit makeify and yuk1n0w | on screen: their existing introduction and link | enters: a short paper-mask reveal | hands over: plain scroll to email
6. Close (quiet) own scene: Close (door) because the current site already has a public email | ends on: the existing invitation and dev@fivefolds.net | footer: footer-contact
7. Footer (quiet) own scene: Footer because the copyright completes the publication | on screen: the existing copyright | enters: with the close | hands over: end of page
Overrides:
- Retain Vite and the existing static deploy routes using Struq's Vite adaptation.
- Use the supplied FF image as the full-bleed opening subject and its cream ground and ink as the brand palette. Use the existing type families and the existing English copy and links.
- Use an original 2D centerpiece with the verified project information. The concept needs no stock product footage, invented UI or 3D.
Assumptions:
- The supplied artwork is the FiveFolds brand image. The brief and the current portfolio provide the public copy and contact details.
Verify: PLAN: PASS and LOOK: PASS on the Vite build. Reduced-motion interaction checks passed at 320, 390, 768 and 1440 pixels. The full checker expects Next.js layout and route files. This build provides fonts, the motion gate and metadata via index.html, mounts Lenis from App, and ships its fallback and discovery files from public/. It uses custom paper scenes with Struq motion primitives. The independent screenshot reviewer reached its provider quota; see .struq/art-direction.md.

## Build checklist
- [x] 1 Project: retain Vite and port selected Struq blocks
- [x] 2 Treatment and approval: PLAN: PASS and approval logged
- [x] 3 Canon: tokens and type written
- [x] 4 Images: supplied artwork integrated
- [x] 5 Scenes: render the approved storyboard
- [x] 6 Build: npm run build passes
- [x] 7 Look: desktop and phone checked with motion and reduced motion
- [ ] 8 Check: check.mjs prints RESULT: PASS or records Vite-specific false findings
