# Control per Veu

Aplicació Vue 3 amb Vuetify que reconeix comandes en català mitjançant la Web
Speech API del navegador.

## Comandes

- **Saluda**: mostra una salutació.
- **Ajuda**: mostra informació de l'aplicació.
- **Esborra** o **Borrar**: restaura el missatge i el color inicials.
- **Mode fosc** o **Mode clar**: canvia el tema de Vuetify.
- Qualsevol altra frase mostra un snackbar d'error durant tres segons.

## Evidències

La captura mostra l'aplicació en mode fosc després de la comanda de veu «Mode
fosc» (reproduïda pel test d'acceptació).

![Mode fosc activat amb la comanda «Mode fosc»](docs/images/mode-fosc.png)

Vitest: **18/18 tests aprovats**.

![Vitest UI amb tots els tests aprovats](docs/images/vitest-ui.png)

Playwright: **8/8 tests d'acceptació aprovats**.

![Playwright UI amb tots els tests aprovats](docs/images/playwright-ui.png)

## Desenvolupament i proves

```sh
npm install
npm run dev
```

Per provar les comandes amb la veu, obre l'aplicació a **Chrome o Edge** i
permet l'accés al micròfon. La Web Speech API pot necessitar connexió a
Internet.

```sh
npm test -- --run
npm run test:ui
npm run test:e2e
npm run test:e2e:ui
```

Si Playwright encara no té Chromium instal·lat, executa `npx playwright install
chromium`.
