# TODO — Contenus à valider avant mise en ligne

Ce fichier recense tous les placeholders et informations manquantes à faire valider par le client **Le Lion Alpha Réseau BTP (LAR)** avant publication du site.

---

## Identité & coordonnées

- [ ] **Logo horizontal** — remplacer `public/logo-horizontal.svg` (placeholder actuel)
- [ ] **Logo vertical** — remplacer `public/logo-vertical.svg` (placeholder actuel)
- [ ] **Téléphone** — actuellement `[À compléter : téléphone]` dans `src/lib/constants.ts`
- [ ] **Email** — actuellement `[À compléter : email]`
- [ ] **Adresse postale exacte** — actuellement « Saint-Priest (69) — Lyon et périphérie »
- [ ] **SIRET** — actuellement `[À compléter : SIRET]`
- [ ] **Liens réseaux sociaux** — Facebook, LinkedIn, etc.

---

## Page d'accueil

- [ ] **Image hero** — remplacer l'image Unsplash par une photo réelle de chantier/équipe
- [ ] **Certifications & assurances** — section « Pourquoi nous choisir »
- [ ] **Galerie réalisations** — 6 images placeholder à remplacer par photos de chantiers réels
- [ ] **Histoire de l'entreprise** — section « À propos »
- [ ] **Avis clients** — section vide en attente de témoignages vérifiés (Google, etc.)

---

## Page Services

- [ ] **Énergies renouvelables** — confirmer si l'activité photovoltaïque est proposée
- [ ] **Autres prestations ENR** — compléter si applicable
- [ ] Valider la liste détaillée des prestations par pôle

---

## Page Jean Diallo

- [ ] **Photo officielle** du dirigeant
- [ ] **Citation d'introduction**
- [ ] **Biographie / parcours professionnel** (3 entrées minimum)
- [ ] **Vision personnelle** pour LAR
- [ ] **Valeurs et engagement** qualité/sécurité
- [ ] **Certifications et habilitations** personnelles

---

## Légal & conformité

- [ ] **Mentions légales** — page dédiée ou contenu dans le footer
- [ ] **Politique de confidentialité** — lien actuellement `[À compléter]`
- [ ] **RGPD** — texte du formulaire de contact (consentement, durée de conservation)
- [ ] **Hébergeur** — informations légales obligatoires

---

## Technique

- [ ] **Formulaire de contact** — brancher l'API `/api/contact` sur un service d'envoi (Resend, Nodemailer, SendGrid…)
- [ ] **Variable d'environnement** `CONTACT_EMAIL` pour la réception des demandes
- [ ] **Google Analytics / suivi** — si souhaité par le client
- [ ] **Favicon** — à créer à partir du logo officiel
- [ ] **SEO** — meta descriptions finales, balises Open Graph, image de partage

---

## Images à fournir par le client

| Emplacement | Format suggéré | Notes |
|---|---|---|
| Hero accueil | 1920×1080 min | Chantier ou équipe |
| Galerie (×6) | 800×800 min | Avant/après chantiers |
| À propos | 1200×900 | Équipe ou locaux |
| Jean Diallo | 600×800 | Portrait professionnel |
| Cartes services (×4) | 600×400 | Optionnel — remplacer Unsplash |

---

## Notes

- Aucun SIRET, téléphone, email, certification ou avis n'a été inventé.
- La zone d'intervention est limitée à « Lyon et sa périphérie » (pas de liste de départements).
- Le photovoltaïque est mentionné comme **activité à confirmer**.
