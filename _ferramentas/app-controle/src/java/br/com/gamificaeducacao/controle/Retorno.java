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

class Retorno implements ValueCallback<String> {
    final Principal a;
    Retorno(Principal a) { this.a = a; }
    public void onReceiveValue(String v) { if (!"true".equals(v)) a.sair(); }
}
