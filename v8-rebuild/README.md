# Padel Arena Manager V8 — ricostruzione

## Regole di progetto
- Questa cartella contiene la nuova V8, indipendente dalla V9 e dal vecchio file monolitico.
- Nessuna modifica o cancellazione ai file V9.
- Nessuna modifica o cancellazione ai dati Supabase durante la fase di ricostruzione.
- Prima si costruiscono moduli piccoli e verificabili; poi si collega il backend esistente.
- Non si pubblica questa versione su GitHub Pages finché i test funzionali e di persistenza non sono superati.

## Architettura prevista
- `index.html`: shell e navigazione.
- `src/core/`: stato, validazione, persistenza, eventi.
- `src/modules/players/`: anagrafiche e importazione.
- `src/modules/tournaments/`: configurazione tornei e iscrizioni.
- `src/modules/scheduling/`: generazione calendario e vincoli.
- `src/modules/results/`: risultati e classifiche.
- `src/modules/rodeo/`: regole Rodeo e gettoni, sopra il motore comune.
- `src/modules/leagues/`: piccoli campionati e manifestazioni tra circoli.
- `tests/`: test automatici puri, senza scritture sul database reale.

## Ordine di lavoro
1. Inventario e protezione delle fonti dati esistenti.
2. Shell e modello dati locale con migrazioni esplicite.
3. Anagrafiche: importazione, normalizzazione e deduplicazione solo in anteprima.
4. Motore calendario condiviso e test dei vincoli.
5. Risultati, classifiche e fasi finali.
6. Integrazione Supabase con salvataggio verificato e gestione errori.
7. Test end-to-end prima della pubblicazione.

## Vincoli inderogabili calendario
- Una coppia mista è composta da un uomo e una donna quando il formato è misto.
- Nessun giocatore ripete il partner, salvo deroga esplicita del formato.
- Nessun giocatore affronta nuovamente la stessa coppia avversaria, salvo deroga esplicita.
- Un giocatore non può essere assegnato a due partite sovrapposte.
- Le regole sono configurabili per formato, ma i vincoli selezionati devono essere verificati prima di confermare il calendario.

## Stato iniziale
Solo fondazione documentale. Nessun dato reale importato, modificato o cancellato.
