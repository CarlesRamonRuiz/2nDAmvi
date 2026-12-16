package com.example.apirest;

import android.content.ContentValues;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.os.Bundle;
import android.widget.ArrayAdapter;
import android.widget.ListView;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;
import retrofit2.Retrofit;
import retrofit2.converter.gson.GsonConverterFactory;

public class MainActivity extends AppCompatActivity {
    ListView list;
    ArrayList<String> titles = new ArrayList<>();
    ArrayAdapter arrayAdapter;
    SQLiteDatabase db;
    SharedPreferences prefs;
    String avui;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main);
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });

        arrayAdapter = new ArrayAdapter(this, android.R.layout.simple_list_item_1, titles);
        list = findViewById(R.id.list);
        list.setAdapter(arrayAdapter);

        // Obrim la BBDD local
        PreusBBDD preusBBDD = new PreusBBDD(this, "DBPreus", null, 1);
        db = preusBBDD.getWritableDatabase();

        // Data del dispositiu i data de la darrera lectura (guardada a preferències)
        avui = new SimpleDateFormat("yyyy-MM-dd").format(new Date());
        prefs = getSharedPreferences("FitxerPreferences", MODE_PRIVATE);
        String dataLectura = prefs.getString("dataLectura", "");

        if (dataLectura.equals(avui)) {
            llegirBBDD();   // mateixa data -> dades de la BBDD local
        } else {
            getPreus();     // data diferent -> llegim de l'API
        }
    }

    // Llegeix els preus de la BBDD i els posa a la llista
    private void llegirBBDD() {
        titles.clear();
        Cursor c = db.rawQuery("SELECT hora, preu FROM preus", null);
        if (c != null && c.moveToFirst()) {
            do {
                String hora = c.getString(0);
                double preu = c.getDouble(1);
                titles.add(hora + "  ->  " + preu + " €/MWh");
            } while (c.moveToNext());
        }
        c.close();
        arrayAdapter.notifyDataSetChanged();
    }

    private void getPreus() {
        Retrofit retrofit = new Retrofit.Builder()
                .baseUrl("https://apidatos.ree.es")
                .addConverterFactory(GsonConverterFactory.create())
                .build();
        PreuService preuService = retrofit.create(PreuService.class);
        Call<Resposta> call = preuService.getPreus(avui + "T00:00", avui + "T23:59", "hour");

        call.enqueue(new Callback<Resposta>() {
            @Override
            public void onResponse(Call<Resposta> call, Response<Resposta> response) {
                // Esborrem les dades antigues i guardem les 24 hores noves a la BBDD
                db.execSQL("DELETE FROM preus");
                // included.get(0) és el preu PVPC
                for (Value preu : response.body().getIncluded().get(0).getAttributes().getValues()) {
                    ContentValues valors = new ContentValues();
                    valors.put("hora", preu.getDatetime().substring(11, 16)); // "00:00"
                    valors.put("preu", preu.getValue());
                    db.insert("preus", null, valors);
                }
                // Actualitzem la data de lectura a les preferències
                SharedPreferences.Editor editor = prefs.edit();
                editor.putString("dataLectura", avui);
                editor.commit();

                llegirBBDD();
            }

            @Override
            public void onFailure(Call<Resposta> call, Throwable t) {
            }
        });
    }
}
