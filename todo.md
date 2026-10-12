# v3-portfolio todo

## Feature playbook (verbatim)
- [ ] 1. `how` over the affected subsystem. skip: greenfield project, no subsystem to walk; content source read directly (v3-myportofolio/src/lib/data.ts)
- [ ] 2. `architect` for parallel design exploration. skip: direction pinned by user (surya-aditya / mariavasilyeva / canvasui refs); data shape named inline below
- [ ] 3. Write the throughput checkpoint as four todo items.
  - [x] Blocking first steps. Scaffold, tokens (global.css), Base layout, data (site.ts), photo pipeline (lib/photos.ts), playwright config. Done in main, commit e411bae.
  - [x] Independent workstreams. A: home (src/pages/index.astro, src/components/home/*, tests/home.spec.ts). B: /photography (src/pages/photography.astro, src/components/photo/*, tests/photography.spec.ts).
  - [x] Shared mutable state. global.css, Base.astro, site.ts, lib/photos.ts, canvasui/*, package.json are read-only for both delegates; a needed change is reported, not made. Only coupling is the view-transition-name `frame-P-12`, fixed in both briefs.
  - [x] Smallest safe decomposition. Two workers, one per surface, each in its own worktree; merged in main.
- [ ] 4. Delegate code-writing to a subagent using your configured feature model
- [ ] 5. Verify on the matching surface.
- [ ] 6. Rebase into small, ordered commits. Stack follow-ups.
- [ ] 7. If the design is contested, `interrogate` before shipping.
- [ ] 8. Run **Opening a PR**. skip: new local repo, no remote yet; user has not asked to publish

## impeccable new-work
- [ ] impeccable context
- [ ] PRODUCT.md (init) for the new project
- [ ] mode-persuade.md (pinned direction, no concept-seed)
- [ ] direction contract in surface brief (home + /photography)
- [ ] craft-floor.md before UI edits
- [ ] build
- [ ] inspect desktop+mobile, detect --json, finish reviewer
- [ ] documenter -> DESIGN.md + .impeccable/design.json

## Decisions (user, 2026-10-12)
- /photography is its own route (Maria-style filmstrip + playhead + collage)
- Selected works = work experience entries; old projects -> compact Archive
- Canvas UI: several effects spread around
