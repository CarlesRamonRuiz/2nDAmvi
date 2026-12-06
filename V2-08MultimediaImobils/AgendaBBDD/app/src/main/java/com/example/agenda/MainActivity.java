package com.example.agenda;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.AdapterView;
import android.widget.ArrayAdapter;
import android.widget.ListView;
import android.widget.TextView;

import java.util.ArrayList;

public class MainActivity extends Activity {
    private static final int EDITAR_CONTACTE = 1;
    private ArrayList<Contacte> AgendaContactes = new ArrayList<Contacte>();
    private ListView lstOpcions;
    private MiAgendaBBDD agendaBBDD;
    private SQLiteDatabase db;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        agendaBBDD = new MiAgendaBBDD(this, "Agenda", null, 1);
        db = agendaBBDD.getWritableDatabase();
        carregarContactes();

        lstOpcions = (ListView) findViewById(R.id.lstOpcions);
        lstOpcions.setAdapter(new AdaptadorTitulares(this));
        lstOpcions.setOnItemClickListener(new AdapterView.OnItemClickListener() {
            @Override
            public void onItemClick(AdapterView<?> parent, View view, int position, long id) {
                obrirContacte(position);
            }
        });
        findViewById(R.id._btnAfegirContacte).setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                obrirContacte(-1);
            }
        });
    }

    private void carregarContactes() {
        AgendaContactes.clear();
        Cursor c = db.rawQuery("SELECT id, nom, cognom, adreca, telefon, email, data FROM agenda", null);
        if (c != null && c.moveToFirst()) {
            do {
                AgendaContactes.add(new Contacte(c.getInt(0), c.getString(1), c.getString(2),
                        c.getString(3), c.getString(4), c.getString(5), c.getString(6)));
            } while (c.moveToNext());
        }
        if (c != null) {
            c.close();
        }
    }

    private void obrirContacte(int position) {
        Intent intent = new Intent(this, Item.class);
        intent.putExtra("posicio", position);
        if (position >= 0) {
            Contacte contacte = AgendaContactes.get(position);
            intent.putExtra("nom", contacte.getNom());
            intent.putExtra("cognom", contacte.getCognom());
            intent.putExtra("adreca", contacte.getAdreca());
            intent.putExtra("telefon", contacte.getTelefon());
            intent.putExtra("email", contacte.getEmail());
            intent.putExtra("data", contacte.getData_naixement());
        }
        startActivityForResult(intent, EDITAR_CONTACTE);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == EDITAR_CONTACTE && resultCode == RESULT_OK && data != null) {
            int position = data.getIntExtra("posicio", -1);
            String accio = data.getStringExtra("accio");
            if ("esborrar".equals(accio)) {
                if (position >= 0 && position < AgendaContactes.size()) {
                    String[] args = new String[]{String.valueOf(AgendaContactes.get(position).getId())};
                    db.delete("agenda", "id=?", args);
                }
            } else {
                ContentValues valors = new ContentValues();
                valors.put("nom", data.getStringExtra("nom"));
                valors.put("cognom", data.getStringExtra("cognom"));
                valors.put("adreca", data.getStringExtra("adreca"));
                valors.put("telefon", data.getStringExtra("telefon"));
                valors.put("email", data.getStringExtra("email"));
                valors.put("data", data.getStringExtra("data"));
                if (position == -1) {
                    db.insert("agenda", null, valors);
                } else if (position >= 0 && position < AgendaContactes.size()) {
                    String[] args = new String[]{String.valueOf(AgendaContactes.get(position).getId())};
                    db.update("agenda", valors, "id=?", args);
                }
            }
            carregarContactes();
            lstOpcions.setAdapter(new AdaptadorTitulares(this));
        }
    }

    class AdaptadorTitulares extends ArrayAdapter<Contacte> {
        private Activity context;

        public AdaptadorTitulares(Activity context) {
            super(context, R.layout.contacte_modificar, AgendaContactes);
            this.context = context;
        }

        @Override
        public View getView(int position, View convertView, ViewGroup parent) {
            LayoutInflater inflater = context.getLayoutInflater();
            View item = inflater.inflate(R.layout.contacte_modificar, parent, false);
            Contacte contacte = AgendaContactes.get(position);
            TextView titol = (TextView) item.findViewById(R.id.lblTitulo);
            TextView subtitol = (TextView) item.findViewById(R.id.lblSubtitulo);
            titol.setText(contacte.getNom() + " " + contacte.getCognom());
            subtitol.setText(contacte.getTelefon() + "\n" + contacte.getEmail());
            return item;
        }
    }
}
