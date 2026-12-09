set -e
SDK=/home/claude/sdk; BT=$SDK/build-tools/35.0.0; JAR=$SDK/platforms/android-34/android.jar
cd /home/claude/app; rm -rf out; mkdir -p out/res out/cls
$BT/aapt2 compile --dir src/res -o out/res.zip
$BT/aapt2 link -o out/base.apk -I $JAR --manifest src/AndroidManifest.xml -A src/assets --min-sdk-version 21 --target-sdk-version 34 out/res.zip --java out/gen
javac -g -nowarn --release 8 -classpath $JAR -d out/cls $(find src/java out/gen -name '*.java') 2>&1 | grep -v "warning" || true
(cd out/cls && jar cf ../cls.jar .) && $BT/d8 --lib $JAR --min-api 21 --output out out/cls.jar
cd out && zip -q base.apk classes.dex && $BT/zipalign -f 4 base.apk alinhado.apk
[ -f /home/claude/app/chave.jks ] || keytool -genkeypair -keystore /home/claude/app/chave.jks -storepass gamifica2026 -keypass gamifica2026 -alias gamifica -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Gamifica Educacao, O=Gamifica Educacao, C=BR" >/dev/null 2>&1
$BT/apksigner sign --ks /home/claude/app/chave.jks --ks-pass pass:gamifica2026 --out controle-da-sala.apk alinhado.apk
$BT/apksigner verify controle-da-sala.apk && ls -la controle-da-sala.apk
