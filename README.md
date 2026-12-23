# Atlas — Maths financières

## Spaceship Hyperlift
Connecter le dépôt privé procontacth-bit/revision-maths-financieres, branche main, dossier racine du dépôt. Chemin : `Dockerfile`. Port de l’application : `APPLICATION_PORT=8080` (à défaut, PORT puis 8080). Cliquer sur Build ou activer les constructions automatiques. Vérifier l’accueil, puis /healthz.

Le serveur Linux sans dépendances démarre avec `node hyperlift.cjs` et écoute sur 0.0.0.0. Seuls les fichiers publics de dist et le point de contrôle sont servis. Aucun volume, aucune clé et aucune commande npm ne sont nécessaires. Les profils restent dans le navigateur de chaque appareil, séparés par adresse. Le site Hyperlift n’a pas d’écran de connexion intégré.

Test local avec Docker : `docker build -t atlas-maths .` puis `docker run --rm -p 127.0.0.1:8080:8080 atlas-maths`. L’interface fonctionne aussi en ouvrant directement dist/index.html. La construction et le démarrage du conteneur sont testés par GitHub Actions.
