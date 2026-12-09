package br.com.gamificaeducacao.controle;

import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.hardware.ConsumerIrManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Vibrator;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

class Ponte {
    final Principal a;
    Ponte(Principal a) { this.a = a; }
    @JavascriptInterface
    public boolean temIR() {
        return a.ir != null && a.ir.hasIrEmitter();
    }

    @JavascriptInterface
    public void transmitir(final int freq, final String csv) {
        if (!temIR()) return;
        String[] p = csv.split(",");
        int n = 0;
        long total = 0;
        int[] pad = new int[p.length];
        for (String x : p) {
            int v = Integer.parseInt(x.trim());
            if (v <= 0) continue;
            if (total + v > 1900000) break;
            total += v;
            pad[n++] = v;
        }
        final int[] padrao = java.util.Arrays.copyOf(pad, n);
        a.fila.execute(new Envio(a.ir, freq, padrao));
    }

    @JavascriptInterface
    public void vibrar(int ms) {
        try {
            Vibrator v = (Vibrator) a.getSystemService(Context.VIBRATOR_SERVICE);
            if (v != null) v.vibrate(ms);
        } catch (Exception e) { }
    }
}
