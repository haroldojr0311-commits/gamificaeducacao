# App Android "Controle da Sala"
Controle remoto por infravermelho (como o Mi Remote). Navegador não acessa o emissor IR, por isso é um app.
- `src/assets/index.html` + `ir.js`: interface e codificadores (NEC, NECext, Samsung32, RC5, RC5X, RC6, SIRC, Kaseikyo, raw).
- `src/assets/codigos.js` (não versionado): gerar o JSON com `python3 tools/parse_irdb.py <Flipper-IRDB> codigos.json` e salvar como `window.DBIR=<json>;` (fetch não funciona em file:// no WebView)
  (base de códigos: github.com/Lucaslhm/Flipper-IRDB).
- `build.sh`: compila com o Android SDK (build-tools 35) e assina com `chave.jks` (fora do repositório; use sempre a mesma chave para o app atualizar sem desinstalar).
- APK publicado em `app/controle-da-sala.apk`; página no portal: `protegido/controle-universal.json`.
