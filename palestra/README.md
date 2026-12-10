# Palestra

App per telefono (si installa dalla schermata Home) per seguire la scheda in palestra:

- **Home**: streak settimanale (settimane consecutive in cui raggiungi l'obiettivo), settimana con i giorni fatti, piano di oggi.
- **Scheda**: giorni ed esercizi modificabili (serie, ripetizioni, recupero, muscoli, note).
- **Allenamento**: kg e ripetizioni per ogni serie (precompilati dall'ultima volta), cronometro e recupero automatico.
- **Personalizza** (tasto +): scegli durata e muscoli sulla figura del corpo e l'app compone l'allenamento dagli esercizi della scheda.
- **Progressi**: minuti, volume, muscoli allenati e record, per settimana, mese o anno.

I dati restano solo sul telefono (localStorage), senza account: usa *Profilo → Salva una copia* per il backup.
Nessuna dipendenza né compilazione: apri `index.html` da un server statico (`python3 -m http.server`).
