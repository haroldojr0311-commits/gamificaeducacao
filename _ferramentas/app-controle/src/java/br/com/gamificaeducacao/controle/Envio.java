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

class Envio implements Runnable {
    final ConsumerIrManager ir; final int f; final int[] p;
    Envio(ConsumerIrManager ir, int f, int[] p) { this.ir = ir; this.f = f; this.p = p; }
    public void run() { try { ir.transmit(f, p); } catch (Exception e) { } }
}
