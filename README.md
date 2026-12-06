# SpinalData — version sans serveur (gratuite)

Front-end React (Vite) qui se déploie sur **Vercel ou Netlify** (gratuit). Les données sont stockées dans **Supabase** (gratuit), pas besoin de serveur à gérer.

- Internes : `/` puis « Commencer » (aucun compte). Ils peuvent **ajouter** des fiches, jamais les lire.
- La fiche couvre : la patiente, la grossesse, l'anesthésie, le résultat, **l'état de la mère après l'opération** et **l'état du nouveau-né**.
- Admin : `/admin` (e-mail + mot de passe). Tableau de bord, suppression de fiches, **téléchargement du CSV**.

## 1. Créer la base Supabase (10 minutes)
1. Créez un compte gratuit sur supabase.com, puis **New project** (choisissez une région en Europe, ex. Frankfurt).
2. **SQL Editor** > New query > collez le contenu de `sql/supabase.sql` > **Run**.
   *(Si votre base Supabase existe déjà : exécutez à la place `sql/migration.sql`, une seule fois. Vos fiches sont conservées.)*
3. **Authentication > Users > Add user** : votre e-mail + un mot de passe fort (cochez « Auto Confirm User »).
4. **Authentication > Sign In / Providers** : désactivez **« Allow new users to sign up »** (important : personne d'autre ne doit pouvoir créer un compte).
5. **Project Settings > API** : copiez **Project URL** et la clé **anon public**. N'utilisez JAMAIS la clé « service_role ».

## 2. Tester sur votre ordinateur
```
npm install
cp .env.example .env      # puis collez l'URL et la clé anon dans .env
npm run dev               # http://localhost:5173  (admin : /admin)
```

## 3. Mettre en ligne (gratuit)
**Vercel** : poussez le dossier sur GitHub > vercel.com > Add New Project > importez le dépôt > dans *Environment Variables* ajoutez `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` > Deploy.
**Netlify** : même principe (Add new site > Import from Git) avec les deux variables ; ou lancez `npm run build` en local et glissez le dossier `dist` sur app.netlify.com/drop.

Partagez aux internes l'adresse de base. L'admin est sur `/admin`.

## Sécurité
- Règles **Row Level Security** : le public peut seulement ajouter ; seul le compte admin connecté peut lire et supprimer ; personne ne peut modifier.
- Chaque valeur est contrôlée **dans la base** (plages et listes fermées) : une valeur absurde est refusée même si quelqu'un contourne le site.
- Aucun nom ni numéro de dossier : identifiants aléatoires, aucun champ libre.
- En-têtes de sécurité (CSP, anti-clickjacking) dans `vercel.json` / `netlify.toml`.
- La clé « anon » est publique par conception ; la protection vient des règles ci-dessus.

## Limites à connaître
- Toute personne ayant le lien peut envoyer des fiches (spam possible). Supprimez-les depuis l'admin ; partagez le lien seulement avec les internes.
- Le plan gratuit de Supabase met le projet **en pause après ~1 semaine sans activité** (réactivation en un clic). Téléchargez régulièrement le CSV comme sauvegarde.
- Accord du comité d'éthique et consentement des patientes obligatoires avant toute donnée réelle.
